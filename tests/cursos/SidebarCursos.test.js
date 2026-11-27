import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePathname } from "next/navigation";
import { SidebarCursos } from "@/features/cursos/ui/SidebarCursos";
import { listarCursos } from "@/features/cursos/data/cursosRepository";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

vi.mock("next/link", () => ({
  default: ({ href, prefetch, children, ...props }) => (
    <a href={href} data-prefetch={String(prefetch)} {...props}>
      {children}
    </a>
  ),
}));

describe("SidebarCursos", () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue("/cursos/1");
  });

  it("mostra links para os três cursos com prefetch ativo", () => {
    render(<SidebarCursos cursos={listarCursos()} />);

    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["/cursos/1", "/cursos/2", "/cursos/3"]);
    links.forEach((link) => expect(link).toHaveAttribute("data-prefetch", "true"));
    expect(screen.getByRole("link", { name: /Sistemas Web/ })).toHaveAttribute("aria-current", "page");
  });

  it("alterna entre expandido e recolhido", async () => {
    render(<SidebarCursos cursos={listarCursos()} />);
    const botao = screen.getByRole("button");

    expect(botao).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Banco de Dados")).toBeInTheDocument();

    await userEvent.click(botao);
    expect(botao).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Banco de Dados")).toHaveClass("somenteLeitor");
    expect(screen.getByRole("link", { name: /Banco de Dados/ })).toBeInTheDocument();

    await userEvent.click(botao);
    expect(botao).toHaveAttribute("aria-expanded", "true");
  });

  it("mantém o estado recolhido quando a rota muda (layout não remonta)", async () => {
    const { rerender } = render(<SidebarCursos cursos={listarCursos()} />);
    await userEvent.click(screen.getByRole("button"));

    vi.mocked(usePathname).mockReturnValue("/cursos/2");
    rerender(<SidebarCursos cursos={listarCursos()} />);

    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("link", { name: /^2/ })).toHaveAttribute("aria-current", "page");
  });
});
