import { put } from "@vercel/blob";
import { rehostNotionFile, rehostNotionFiles } from "./images";

jest.mock("@vercel/blob", () => ({ put: jest.fn() }));

const mockPut = put as jest.Mock;

beforeEach(() => {
  mockPut.mockReset();
  mockPut.mockResolvedValue({ url: "https://example.public.blob.vercel-storage.com/notion-images/abc.png" });
});

describe("rehostNotionFile", () => {
  it("downloads the Notion file and re-uploads it to Blob under a stable pathname", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: new Headers({ "content-type": "image/png" }),
      arrayBuffer: async () => new ArrayBuffer(4),
    });

    const url = await rehostNotionFile({
      name: "dashboard.png",
      url: "https://s3.example.com/files/abc123/dashboard.png?X-Amz-Signature=xyz",
    });

    expect(fetch).toHaveBeenCalledWith("https://s3.example.com/files/abc123/dashboard.png?X-Amz-Signature=xyz");
    expect(mockPut).toHaveBeenCalledWith(
      expect.stringMatching(/^notion-images\/[a-f0-9]{24}\.png$/),
      expect.any(Buffer),
      expect.objectContaining({ access: "public", addRandomSuffix: false, allowOverwrite: true }),
    );
    expect(url).toBe("https://example.public.blob.vercel-storage.com/notion-images/abc.png");
  });

  it("derives the same pathname for the same underlying file regardless of query string", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: new Headers(),
      arrayBuffer: async () => new ArrayBuffer(4),
    });

    await rehostNotionFile({ name: "a.png", url: "https://s3.example.com/files/abc123/a.png?sig=1" });
    await rehostNotionFile({ name: "a.png", url: "https://s3.example.com/files/abc123/a.png?sig=2" });

    const [firstPathname] = mockPut.mock.calls[0];
    const [secondPathname] = mockPut.mock.calls[1];
    expect(firstPathname).toBe(secondPathname);
  });

  it("throws when the download fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 404 });

    await expect(rehostNotionFile({ name: "missing.png", url: "https://s3.example.com/missing.png" })).rejects.toThrow(
      "Failed to download Notion file",
    );
  });
});

describe("rehostNotionFiles", () => {
  it("rehosts every file and preserves order", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: new Headers(),
      arrayBuffer: async () => new ArrayBuffer(4),
    });
    mockPut
      .mockResolvedValueOnce({ url: "https://blob.example.com/one.png" })
      .mockResolvedValueOnce({ url: "https://blob.example.com/two.png" });

    const urls = await rehostNotionFiles([
      { name: "one.png", url: "https://s3.example.com/one.png" },
      { name: "two.png", url: "https://s3.example.com/two.png" },
    ]);

    expect(urls).toEqual(["https://blob.example.com/one.png", "https://blob.example.com/two.png"]);
  });
});
