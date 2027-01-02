import { startFakeAnthropic } from "../scripts/lib/fake-anthropic";

void startFakeAnthropic(Number(process.argv[2])).then((s) => console.log(`AI giả đang chạy ở ${s.url}`));
