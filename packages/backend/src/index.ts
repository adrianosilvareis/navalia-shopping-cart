import 'dotenv/config';
import { createExpressApp } from './config/express'

const server = createExpressApp();
const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${3000}`);
});