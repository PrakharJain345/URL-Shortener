import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const LandingPage = () => {

    const [longURL,setlongURL]= useState();
    const navigate= useNavigate();
    const handleShorten= (e)=>{
        e.preventDefault();
        if(longURL)navigate(`/auth?createNew=${longURL}`);
    }
  return (
    <div className="flex flex-col items-center ">
      <h2 className="my-10 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text center font-extrabold">
        The only URL Shortener <br /> you&rsquo;ll need! 👇
      </h2>
      <form onSubmit={handleShorten} className="sm:h-14 flex flex-col sm:flex-row w-full md:w-2/4 gap-2 ">
        <Input
          type="url"
          placeholder="Enter your long URL"
          value={longURL}
          onChange={(e) => setlongURL(e.target.value)}
          className="h-full flex-1 py-4 px-4"
        />
        <Button className="h-full " type="submit" variant="destructive">
          Shorten!
        </Button>
      </form>
      <img
        src="/banner.jpeg"
        alt="Banner Image"
        className=" w-full my-11 md:px-11"
      />
      <Accordion type="single" collapsible className="w-full md:px-11">
        <AccordionItem value="item-1">
          <AccordionTrigger>How does the Trimrr URL Shortener work?</AccordionTrigger>
          <AccordionContent>
            Trimrr URL Shortener works by taking a long URL and generating a
            unique, shortened version of it. When someone clicks on the shortened
            link, they are redirected to the original long URL.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-1">
          <AccordionTrigger>What analytics are available for my shortened links?</AccordionTrigger>
          <AccordionContent>
            You can track the number of clicks, geolocation data of the
            clicks and device types(mobile/desktop) for each of your shortened links.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-1">
          <AccordionTrigger>Do I need an account to use the app?</AccordionTrigger>
          <AccordionContent>
            No, you can use the Trimrr URL Shortener without creating an account but after creating an account you can manage your links smoothly.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default LandingPage;
