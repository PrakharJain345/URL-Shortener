import React, { useEffect, useState } from "react";
import { BarLoader } from "react-spinners";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Filter } from "lucide-react";
import useFetch from "../hooks/use-fetch.jsx";
import { getUrls } from "../db/apiUrls";
import { UrlState } from "../context";
import { getClicksForUrls } from "../db/apiClicks";
import LinkCard from "../components/link-card";
import CreateLink from "../components/create-link.jsx";

export const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { user, loading: userLoading } = UrlState();
  const { loading, error, data: urls, fn: fnUrls } = useFetch(getUrls);
  const {
    loading: loadingClicks,
    data: clicks,
    fn: fnClicks,
  } = useFetch(getClicksForUrls);

  useEffect(() => {
    if (user?.id) {
      fnUrls(user.id);
    }
  }, [user?.id, fnUrls]);

  useEffect(() => {
    if (urls?.length) {
      fnClicks(urls.map((url) => url.id));
    }
  }, [urls, fnClicks]);

  if (userLoading) return <p className="text-center mt-10">Loading user...</p>;
  if (!user?.id) return <p className="text-center mt-10">No user found.</p>;

  const filteredUrls = urls?.filter((url) =>
    url.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8 p-4">
      {(loading || loadingClicks) && (
        <BarLoader width={"100%"} color="#36d7b7" />
      )}

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Links Created</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{urls?.length || 0}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Clicks</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{clicks?.length || 0}</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-extrabold">My Links</h1>
        <CreateLink fetchUrls={fnUrls} />
      </div>

      <div className="flex items-center gap-2">
        <Input
          type="text"
          placeholder="Filter links..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Filter className="absolute top-2 right-2 p-1" />
      </div>

      {error && <p className="text-red-500">{error.message}</p>}
      {(filteredUrls || [] ).map((url,i)=>
      {
          return <LinkCard key={i} url={url} fetchUrls={fnUrls} />;
      })}
    </div>
  );
};

export default Dashboard;
