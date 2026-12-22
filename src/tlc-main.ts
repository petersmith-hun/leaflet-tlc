import buildTime from "@build-time" with { type: "json" };
import packageJson from "@package" with { type: "json" };
import log from "@app/util/simple-logger";
import { controller } from "@app/controller";

(async () => {
    log.info(`Running TLC version ${packageJson.version} built on ${buildTime.buildTime}`);
    await controller.init();
})();
