import Home from './home';
import Contributions from './contributions';

export const revalidate = 3600;

export default function Page() {
  return <Home contributions={<Contributions />} />;
}
