import { renderShareImage } from "../../../og/share-image";
import { article } from "../article";

export const dynamic = "force-static";

export const GET = () => renderShareImage(article.title);
