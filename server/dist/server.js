import app from "./app.js";
import { env } from "./config/env.js";
app.listen(env.port, () => {
    console.log(`NØRTH API running on http://localhost:${env.port}`);
});
//# sourceMappingURL=server.js.map