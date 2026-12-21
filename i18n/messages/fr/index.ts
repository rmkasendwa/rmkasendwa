import navigation from './navigation';
import hero from './hero';
import about from './about';
import experience from './experience';
import education from './education';
import projects from './projects';
import milestones from './milestones';
import notes from './notes';
import contact from './contact';
import ai from './ai';
import products from './products';
import activity from './activity';

export default {
  navigation,
  hero,
  about,
  experience,
  education,
  projects,
  milestones,
  notes,
  contact,
  ai,
  products,
  activity,
} satisfies typeof import('../en').default;
