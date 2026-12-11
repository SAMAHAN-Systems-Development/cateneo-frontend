import type { ComponentType, ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import CateneansPage from "@/app/(superadmin)/dashboard/cateneans/page";
import KitteneansPage from "@/app/(superadmin)/dashboard/kitteneans/page";
import CrossedTheRainbowPage from "@/app/(superadmin)/dashboard/crossed-the-rainbow/page";
import { DeleteCatModal } from "@/components/ui/delete-cat-modal";

const { useGetAllCats, refetch } = vi.hoisted(() => ({
  useGetAllCats: vi.fn(),
  refetch: vi.fn(),
}));

vi.mock("@/client/queries/cat-queries", () => ({ useGetAllCats }));
vi.mock("@/components/sections/dashboard-category-shell", () => ({
  default: ({ children }: { children: ReactNode }) => children,
}));

const conflict = {
  statusCode: 409,
  error: "Conflict",
  code: "CAT_DELETE_BLOCKED_ADOPTION_PENDING",
  message: "Cat cannot be deleted because it is Adoption Pending.",
  path: "/api/cats/admin/20",
  timestamp: "2026-12-02T02:23:48.270Z",
};

function conflictResponse() {
  return new Response(JSON.stringify(conflict), {
    status: 409,
    headers: { "Content-Type": "application/json" },
  });
}

function renderPage(Page: ComponentType, classification = "CATenean") {
  useGetAllCats.mockReturnValue({
    data: {
      data: [
        {
          id: 20,
          name: "Miming",
          sex: "Male",
          colors: ["Orange"],
          classification,
          status: "Adoption Pending",
          personality: "Friendly",
          reproductiveStatus: "Neutered",
        },
      ],
      meta: { total: 1, page: 1, limit: 5, totalPages: 1 },
    },
    isLoading: false,
    isFetching: false,
    isError: false,
    refetch,
  });
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false, gcTime: 0 } },
  });
  render(
    <QueryClientProvider client={client}>
      <Page />
    </QueryClientProvider>,
  );
}

async function openDeleteDialog() {
  fireEvent.click(screen.getByRole("button", { name: "Open card actions" }));
  fireEvent.click(await screen.findByRole("button", { name: "Delete" }));
  return screen.findByRole("dialog", { name: "Delete Miming" });
}

describe("cat deletion errors", () => {
  let fetchMock: ReturnType<typeof vi.fn<typeof fetch>>;

  beforeEach(() => {
    refetch.mockReset();
    fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ["Cateneans", CateneansPage, "CATenean"],
    ["Kitteneans", KitteneansPage, "KITTENean"],
    ["Crossed the Rainbow cats", CrossedTheRainbowPage, "CATenean"],
    ["Crossed the Rainbow kittens", CrossedTheRainbowPage, "KITTENean"],
  ] as const)("shows the API message for a 409 in %s", async (_view, Page, classification) => {
    fetchMock.mockResolvedValueOnce(conflictResponse());
    renderPage(Page, classification);
    await openDeleteDialog();
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(conflict.message);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/cats\/admin\/20$/),
      expect.objectContaining({ method: "DELETE", credentials: "include" }),
    );
    expect(refetch).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Confirm" })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await openDeleteDialog();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("prevents duplicate requests while pending and allows retry after a conflict", async () => {
    let finishRequest!: (response: Response) => void;
    fetchMock.mockReturnValueOnce(new Promise((resolve) => {
      finishRequest = resolve;
    }));
    renderPage(CateneansPage);
    const dialog = await openDeleteDialog();
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));

    const pendingButton = screen.getByRole("button", { name: "Deleting..." });
    expect(pendingButton).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    fireEvent.click(pendingButton);
    fireEvent.click(dialog);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(dialog).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());

    await act(async () => finishRequest(conflictResponse()));
    expect(await screen.findByRole("alert")).toHaveTextContent(conflict.message);

    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(refetch).toHaveBeenCalledOnce();
  });

  it("shows a fallback message when the failure has no usable message", async () => {
    render(
      <DeleteCatModal onConfirm={async () => { throw new Error(); }} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Failed to delete cat. Please try again.",
    );
  });
});
