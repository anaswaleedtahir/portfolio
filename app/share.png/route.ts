import { identity } from "../identity/identity";
import { renderShareImage } from "../og/share-image";

export const dynamic = "force-static";

export const GET = () => renderShareImage(identity.headline);
