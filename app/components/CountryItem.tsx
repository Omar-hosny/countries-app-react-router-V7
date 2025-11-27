import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Link } from "react-router";
import { ArrowRightIcon } from "lucide-react";
import type { Country } from "~/routes/countries";
const CountryItem = ({ country }: { country: Country }) => {
  return (
    <Card
      key={country.name.common}
      className=" w-full gap-2  rounded-lg shadow-none"
    >
      <CardHeader>
        <CardTitle className="text-xl">
          <img
            className="w-full h-32 object-cover object-center"
            src={country.flags.png}
            alt={country.name.common}
          />
        </CardTitle>
        <CardDescription className="text-lg ">
          <p className="font-medium text-gray-800">
            Name: {country.name.common}
          </p>
          <p className="text-gray-800">Capital: {country.capital}</p>
          <p className="text-gray-800">Region: {country.region}</p>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-lg text-gray-500 mt-2" suppressHydrationWarning>
          Population: {country?.population?.toLocaleString("en-US")}
        </p>
      </CardContent>
      <CardFooter className="flex items-center gap-2">
        <CardAction className="text-lg text-gray-500">
          <Button variant="secondary" asChild className="p-2">
            <Link to={`/countries/${country.name.common}`}>
              Explore now
              <ArrowRightIcon />
            </Link>
          </Button>
        </CardAction>
      </CardFooter>
    </Card>
  );
};

export default CountryItem;
