// MSW fake server: lets tests answer network requests without calling the real API
import { setupServer } from "msw/node";

export const server = setupServer();