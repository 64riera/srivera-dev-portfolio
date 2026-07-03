import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/test-utils/render";
import { ProjectGallery } from "./ProjectGallery";

const images = [
  { src: "/one.png", alt: "First screenshot" },
  { src: "/two.png", alt: "Second screenshot" },
  { src: "/three.png", alt: "Third screenshot" },
];

describe("ProjectGallery", () => {
  it("renders a thumbnail button for every image and nothing when there are none", () => {
    const { rerender } = render(<ProjectGallery images={images} />);
    for (const image of images) {
      expect(screen.getByAltText(image.alt)).toBeInTheDocument();
    }

    rerender(<ProjectGallery images={[]} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens a fullscreen lightbox with the clicked image on click", async () => {
    const user = userEvent.setup();
    render(<ProjectGallery images={images} />);

    await user.click(screen.getByAltText(images[1].alt).closest("button")!);

    const dialog = screen.getByRole("dialog", { name: images[1].alt });
    expect(dialog).toBeInTheDocument();
  });

  it("navigates to the next and previous image, wrapping at the edges", async () => {
    const user = userEvent.setup();
    render(<ProjectGallery images={images} />);

    await user.click(screen.getByAltText(images[0].alt).closest("button")!);
    expect(screen.getByRole("dialog", { name: images[0].alt })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next/i }));
    expect(screen.getByRole("dialog", { name: images[1].alt })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /previous/i }));
    await user.click(screen.getByRole("button", { name: /previous/i }));
    expect(screen.getByRole("dialog", { name: images[2].alt })).toBeInTheDocument();
  });

  it("closes on Escape", async () => {
    const user = userEvent.setup();
    render(<ProjectGallery images={images} />);

    await user.click(screen.getByAltText(images[0].alt).closest("button")!);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes on close button and on backdrop click", async () => {
    const user = userEvent.setup();
    const { container } = render(<ProjectGallery images={images} />);

    await user.click(screen.getByAltText(images[0].alt).closest("button")!);
    await user.click(screen.getByRole("button", { name: /close/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByAltText(images[0].alt).closest("button")!);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(container.querySelector(".backdrop")!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("hides prev/next controls when there is only one image", async () => {
    const user = userEvent.setup();
    render(<ProjectGallery images={[images[0]]} />);

    await user.click(screen.getByAltText(images[0].alt).closest("button")!);
    expect(screen.queryByRole("button", { name: /next/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /previous/i })).not.toBeInTheDocument();
  });
});
