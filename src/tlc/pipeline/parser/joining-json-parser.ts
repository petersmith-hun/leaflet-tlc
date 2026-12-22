import { Observable } from "rxjs";
import Parser from "@app/pipeline/parser";
import log from "@app/util/simple-logger";

const newLineCharacter = "\n";
const openingCurlyBracketCharacter = "{";

/**
 * Parser implementation that can convert multiple corresponding string objects into a single JSON document. This behavior
 * is achieved by maintaining a local "buffer", and awaiting the corresponding pieces, then joining them together.
 * Therefore, this parser must not be shared among different log streams, each log pipeline should have its own instance.
 */
export default class JoiningJsonParser implements Parser<string, object> {

    private buffer: string[];

    constructor() {
        this.buffer = [];
    }

    parse(inputData: string): Observable<object> {

        return new Observable(subscriber => {

            this.buffer.push(inputData);
            if (inputData.endsWith(newLineCharacter)) {
                this.buffer.join("")
                    .trim()
                    .split(newLineCharacter)
                    // below is a temporary fix for the JSON parsing issue caused by the unexpected additional Docker stdout headers
                    .map(value => value.startsWith(openingCurlyBracketCharacter)
                        ? value
                        : value.substring(value.indexOf(openingCurlyBracketCharacter)))
                    .forEach(value => {
                        try {
                            subscriber.next(JSON.parse(value));
                        } catch (error) {
                            log.warn(`Log message could not be parsed as JSON: ${value}: ${String(error)}`);
                        }
                    });
                this.buffer = [];
            }
        });
    }
}
