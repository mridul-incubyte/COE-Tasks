import type { Route } from "./types/home";
import { Welcome } from "../welcome/welcome";
import type { Tease } from "../teaserlist/teasrlist";
import TeaseList from "../teaserlist/teasrlist";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

const TeaseListData: Tease[] = [
    {name:"Tease 1", description: "This is the first tease.", image: "https://via.placeholder.com/150", link: "/tease/1"},
    {name:"Tease 2", description: "This is the second tease.", image: "https://via.placeholder.com/150", link: "/tease/2"},
    {name:"Tease 3", description: "This is the third tease.", image: "https://via.placeholder.com/150", link: "/tease/3"},
    {name:"Tease 4", description: "This is the fourth tease.", image: "https://via.placeholder.com/150", link: "/tease/4"},
    {name:"Tease 5", description: "This is the fifth tease.", image: "https://via.placeholder.com/150", link: "/tease/5"},
]

export default function Home() {
  return (
    <div>
      <TeaseList teases={TeaseListData} />
    </div>
  );
}
