import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Input } from "~/components/ui/input";
import type { Route } from "./+types";
import CountryItem from "~/components/CountryItem";

export function meta() {
  return [
    { title: "Explore countries Page" },
    {
      name: "description",
      content: "Explore countries page using react router v7",
    },
  ];
}

export async function loader() {
  const countries = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags"
  );
  const data = await countries.json();
  return data;
}

export interface Country {
  name: {
    common: string;
  };
  capital: string[];
  region: string;
  population: number;
  flags: {
    png: string;
  };
}

const Countries = ({ loaderData }: Route.ComponentProps) => {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const filteredCountries = loaderData.filter((country: Country) => {
    const matchesRegion =
      !region || country.region.toLowerCase() === region.toLowerCase();
    const matchesSearch =
      !search ||
      country.name.common.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="w-full p-6  flex flex-col items-center gap-4">
      <h1 className="text-4xl font-medium">Countries List</h1>
      <div className="w-full max-w-5xl mx-auto flex items-center gap-4">
        <Input
          type="text"
          placeholder="Search countries..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          value={region}
          onValueChange={(value) => setRegion(value === "all" ? "" : value)}
        >
          <SelectTrigger className="w-[120px] md:w-[200px]">
            <SelectValue placeholder="Select a region" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="asia">Asia</SelectItem>
              <SelectItem value="europe">Europe</SelectItem>
              <SelectItem value="africa">Africa</SelectItem>
              <SelectItem value="oceania">Oceania</SelectItem>
              <SelectItem value="americas">Americas</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      {filteredCountries?.length === 0 && (
        <div className="w-full max-w-5xl mx-auto py-6 px-4">
          <p className="text-red-500 text-2xl">No countries found</p>
        </div>
      )}
      <section className=" w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCountries?.map((country: Country) => (
          <CountryItem key={country.name.common} country={country} />
        ))}
      </section>
    </div>
  );
};

export default Countries;
