jest.mock("./client", () => ({ queryDatabase: jest.fn() }));
jest.mock("./images", () => ({
  rehostNotionFile: jest.fn(),
  rehostNotionFiles: jest.fn(),
}));

import { queryDatabase } from "./client";
import { rehostNotionFile, rehostNotionFiles } from "./images";
import { fetchProjects } from "./projects";

const mockedQueryDatabase = queryDatabase as jest.Mock;
const mockedRehostNotionFile = rehostNotionFile as jest.Mock;
const mockedRehostNotionFiles = rehostNotionFiles as jest.Mock;

function richText(text: string) {
  return { type: "rich_text", rich_text: text ? [{ plain_text: text }] : [] };
}

function urlProp(value: string | null) {
  return { type: "url", url: value };
}

function filesProp(files: Array<{ name: string; url: string }>) {
  return { type: "files", files: files.map((f) => ({ name: f.name, type: "external", external: { url: f.url } })) };
}

function projectPage() {
  return {
    id: "project-1",
    properties: {
      Slug: richText("idr-greenhouse"),
      "Title ES": richText("Hidrux"),
      "Title EN": richText("Hidrux"),
      "Desc ES": richText("Descripcion"),
      "Desc EN": richText("Description"),
      Tech: richText("ESP32 (C++), Node.js"),
      "Features ES": richText("Feature uno\nFeature dos"),
      "Features EN": richText("Feature one\nFeature two"),
      "Award ES": richText("Ganador"),
      "Award EN": richText("Winner"),
      "Detail ES": richText("Parrafo uno\nParrafo dos"),
      "Detail EN": richText("Paragraph one\nParagraph two"),
      "Link URL": urlProp("https://example.com"),
      "Link Label ES": richText("Visitar"),
      "Link Label EN": richText("Visit"),
      Thumbnail: filesProp([{ name: "dashboard.png", url: "https://s3.example.com/dashboard.png" }]),
      Gallery: filesProp([
        { name: "dashboard.png", url: "https://s3.example.com/dashboard.png" },
        { name: "login.png", url: "https://s3.example.com/login.png" },
      ]),
    },
  };
}

beforeEach(() => {
  jest.clearAllMocks();
  mockedRehostNotionFile.mockResolvedValue("https://blob.example.com/thumbnail.png");
  mockedRehostNotionFiles.mockResolvedValue([
    "https://blob.example.com/dashboard.png",
    "https://blob.example.com/login.png",
  ]);
});

describe("fetchProjects", () => {
  afterEach(() => {
    delete process.env.NOTION_PROJECTS_DATABASE_ID;
  });

  it("throws when the database id env var is missing", async () => {
    await expect(fetchProjects()).rejects.toThrow("NOTION_PROJECTS_DATABASE_ID");
  });

  it("maps a project row into bilingual ProjectItems with rehosted images", async () => {
    process.env.NOTION_PROJECTS_DATABASE_ID = "db-id";
    mockedQueryDatabase.mockResolvedValue([projectPage()]);

    const { es, en } = await fetchProjects();

    expect(es).toHaveLength(1);
    expect(es[0]).toMatchObject({
      slug: "idr-greenhouse",
      title: "Hidrux",
      desc: "Descripcion",
      tech: ["ESP32 (C++)", "Node.js"],
      features: ["Feature uno", "Feature dos"],
      award: "Ganador",
      detail: ["Parrafo uno", "Parrafo dos"],
      link: { href: "https://example.com", label: "Visitar" },
    });
    expect(es[0].image).toEqual({ src: "https://blob.example.com/thumbnail.png", alt: "Captura de Hidrux" });
    expect(es[0].gallery).toEqual([
      { src: "https://blob.example.com/dashboard.png", alt: "Captura de Hidrux (1)" },
      { src: "https://blob.example.com/login.png", alt: "Captura de Hidrux (2)" },
    ]);

    expect(en[0].desc).toBe("Description");
    expect(en[0].award).toBe("Winner");
    expect(en[0].link).toEqual({ href: "https://example.com", label: "Visit" });
    expect(en[0].image?.alt).toBe("Hidrux screenshot");
    expect(en[0].gallery?.[1].alt).toBe("Hidrux screenshot (2)");
  });

  it("leaves image, gallery, award and link undefined when their Notion fields are empty", async () => {
    process.env.NOTION_PROJECTS_DATABASE_ID = "db-id";
    const page = projectPage();
    page.properties.Thumbnail = filesProp([]);
    page.properties.Gallery = filesProp([]);
    page.properties["Award ES"] = richText("");
    page.properties["Award EN"] = richText("");
    page.properties["Link URL"] = urlProp(null);
    mockedQueryDatabase.mockResolvedValue([page]);

    const { es } = await fetchProjects();

    expect(es[0].image).toBeUndefined();
    expect(es[0].gallery).toBeUndefined();
    expect(es[0].award).toBeUndefined();
    expect(es[0].link).toBeUndefined();
    expect(mockedRehostNotionFile).not.toHaveBeenCalled();
    expect(mockedRehostNotionFiles).not.toHaveBeenCalled();
  });
});
