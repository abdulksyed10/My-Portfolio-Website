import { Contact } from '../sections/Contact.jsx';
import { P1Story } from '../sections/P1Story.jsx';
import { Race } from '../sections/Race.jsx';
import { Radio } from '../sections/Radio.jsx';
import { Scorecard } from '../sections/Scorecard.jsx';
import { Squad } from '../sections/Squad.jsx';
import { Thesis } from '../sections/Thesis.jsx';
import { Trail } from '../sections/Trail.jsx';

export function Home() {
  return (
    <>
      <Race />
      <P1Story />
      <Squad />
      <Scorecard />
      <Trail />
      <Thesis />
      <Contact />
      <Radio />
    </>
  );
}
