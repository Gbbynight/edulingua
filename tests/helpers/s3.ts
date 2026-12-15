import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
// s3rver: máy chủ S3 giả lập chạy cục bộ – CHỈ dùng trong kiểm thử
// eslint-disable-next-line @typescript-eslint/no-require-imports
const S3rver = require("s3rver");

export async function startS3() {
  const dir = await mkdtemp(path.join(tmpdir(), "edulingua-s3-"));
  const server = new S3rver({ port: 0, address: "127.0.0.1", silent: true, directory: dir, configureBuckets: [{ name: "edulingua-test" }] });
  const { port } = await server.run();
  return {
    config: { bucket: "edulingua-test", region: "us-east-1", endpoint: `http://127.0.0.1:${port}`, accessKeyId: "S3RVER", secretAccessKey: "S3RVER", forcePathStyle: true, prefix: "school-a" },
    stop: () => server.close(),
  };
}
