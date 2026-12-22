import GithubActivity from './github-activity';
import Home from './reference-home';
import { requestLanguage } from '@/i18n/server';

export default async function Page() {
  const activity = process.env.GITHUB_ACTIVITY_TOKEN?.trim() ? <GithubActivity /> : null;

  return <Home {...await requestLanguage()} activity={activity} />;
}
