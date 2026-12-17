import { serve } from "./server";
serve(Number(process.env.PORT ?? 4173)).then(({ base }) => console.log(base));
