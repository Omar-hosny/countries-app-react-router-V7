import { Link } from "react-router";
import type { Route } from "./+types/home";
import { Button } from "~/components/ui/button";
import { ArrowRightIcon } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Explore countries data" },
    {
      name: "description",
      content: "Explore countries data using react router v7",
    },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col items-start flex-1 md:flex-row gap-4 w-full p-6">
      <section className="w-full flex flex-col items-start min-h-[calc(100vh-20rem)] gap-4 h-full justify-center flex-1  rounded-lg p-6">
        <div className="w-full flex items-start flex-col space-y-2.5">
          <h1 className="text-5xl font-medium">Explore countries data</h1>
          <div className="text-2xl flex flex-col md:flex-row gap-0.5">
            Discover countries data with
            <p className="text-2xl text-blue-800 ">Real-time data</p>
          </div>
        </div>
        <div className="flex items-center gap-4 ">
          <Button variant="default" asChild className="p-2">
            <Link to="/countries" className="">
              Explore now
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button variant="secondary" asChild className="p-2">
            <Link to="/about" className="">
              About
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </section>
      <section className="w-full h-full bg-amber-50 flex items-center  justify-center flex-1">
        <img
          src="/home-image.jpg"
          alt="countries"
          className="w-full h-full object-cover object-center rounded-lg"
        />
      </section>
    </div>
  );
}
