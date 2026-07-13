import "dotenv/config";
import { app } from "./server";
import { startEmailWorker } from "./worker";

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, () => {
  console.log(`🚀 API rodando em http://localhost:${PORT}`);
  
  startEmailWorker();
});