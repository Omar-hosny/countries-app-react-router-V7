import { Link } from "react-router";
import type { Country } from "../countries";
import type { Route } from "./+types";
import { Button } from "~/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";

export async function loader({ params }: Route.LoaderArgs) {
  const countryName = params.countryName;
  const res = await fetch(
    `https://restcountries.com/v3.1/name/${countryName}?fullText=true`
  );

  if (!res.ok) {
    throw new Response("Country not found", { status: res.status });
  }

  const data = (await res.json()) as Country[];
  return data;
}

export function meta({ loaderData }: Route.MetaArgs) {
  const country = loaderData?.[0];
  return [
    { title: country ? `${country.name.common} - Country Info` : "Loading..." },
    {
      name: "description",
      content: country
        ? `Learn about ${country.name.common}: capital, region, and more.`
        : "Finding country info...",
    },
  ];
}

const Country = ({ loaderData }: Route.ComponentProps) => {
  const country = loaderData?.[0];
  return (
    <section className="w-full max-w-5xl mt-10 mx-auto flex flex-col justify-center items-center gap-4 bg-gray-100 rounded-2xl p-6">
      <div className="w-full flex items-center justify-start gap-2">
        <Button variant="outline" asChild>
          <Link to="/countries" className="bg-white flex items-center gap-2">
            <ArrowLeftIcon />
            Back to countries
          </Link>
        </Button>
      </div>

      <h1 className="text-4xl font-medium">Country {country?.name.common}</h1>
      <img
        className="w-full max-h-96 max-w-96 rounded-2xl object-contain object-center"
        src={country?.flags.png}
        alt={country?.name.common}
      />
      <div className="flex flex-col gap-2 w-full items-center">
        <p className="text-2xl ">Capital: {country?.capital?.[0]}</p>
        <p className="text-2xl">Region: {country?.region}</p>
        <p className="text-2xl text-gray-500" suppressHydrationWarning>
          Population: {country?.population.toLocaleString("en-US")}
        </p>
      </div>
    </section>
  );
};

export default Country;
