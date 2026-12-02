import { CtaBand } from '../../components/ui';
import { CLOSING } from '../../content/home';

export function Closing() {
  return <CtaBand heading={CLOSING.headline} body={CLOSING.body} label={CLOSING.cta} to="/audit" />;
}
