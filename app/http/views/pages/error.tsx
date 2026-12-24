import { Layout } from "../layout.tsx";

type Props = { title: string; message: string };

export function ErrorPage({ title, message }: Props) {
  return (
    <Layout title={title} description={message} noindex>
      <p>{message}。</p>
    </Layout>
  );
}
