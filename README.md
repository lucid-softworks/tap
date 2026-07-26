# @lucid-softworks/tap

Run a synchronous side effect and return the original value.

```ts
import { tap } from "@lucid-softworks/tap";

const loadConfig = () => ({ port: 3000 });
const config = tap(loadConfig(), (value) => console.debug(value));
```
