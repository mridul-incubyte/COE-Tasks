import type { Route } from "./types/home";
import { Welcome } from "../welcome/welcome";
import TeaseList from "../teaserlist/Teasrlist";
import PageList from "~/pagelist/pagelist";
import { ContactForm } from "../Components/ContactForm";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div>
      <Welcome />
      <TeaseList />
      <PageList />
      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact us</h2>
        <ContactForm onSubmit={() => {}} />
      </section>
    </div>
  );
}
