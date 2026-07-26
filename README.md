# @lucid-softworks/tap

Run a synchronous side effect and return the original value.

```ts
import { tap } from "@lucid-softworks/tap";

const config = tap(loadConfig(), (value) => logger.debug(value));
```
