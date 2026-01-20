import React, { useEffect, useRef, useState } from "react";
import { UrlState } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Error from "./error.jsx";
import { Card } from "@/components/ui/card";
import * as yup from "yup";
import QRCode from "react-qr-code";
import { createUrl } from "../db/apiUrls.js";
import useFetch from "../hooks/use-fetch.jsx";
import { BeatLoader } from "react-spinners";

function CreateLink({ fetchUrls }) {
  const { user } = UrlState();
  const navigate = useNavigate();
  const svgRef = useRef();
  let [searchParams, setSearchParams] = useSearchParams();
  const longLink = searchParams.get("createNew");

  const [errors, setErrors] = useState({});
  const [formValues, setFormValues] = useState({
    title: "",
    longUrl: longLink || "",
    customUrl: ""
  });

  const schema = yup.object().shape({
    title: yup.string().required("Title is required"),
    longUrl: yup.string().url("Invalid URL").required("Long URL is required"),
    customUrl: yup
      .string()
      .matches(/^[a-zA-Z0-9-_]*$/, "Only letters, numbers, hyphens, underscores allowed")
      .notRequired(),
  });

  const handleChange = (e) => {
    setFormValues({ ...formValues, [e.target.id]: e.target.value });
  };

  const { loading, error, data, fn: fnCreateUrl } = useFetch(createUrl);

  useEffect(() => {
    if (data && error === null) {
      // refresh parent list if provided
      if (typeof fetchUrls === "function") {
        try {
          fetchUrls(user?.id);
        } catch {
          // ignore
        }
      }
      // navigate to the created link's detail page
      navigate(`/link/${data[0]?.id}`);
    }
  }, [data, error, fetchUrls, navigate, user?.id]);

  const createNewLink = async () => {
    setErrors({});
    try {
      schema.validateSync(formValues, { abortEarly: false });

      let blob = null;

      // Convert the rendered QR SVG to PNG blob for upload
      try {
        const svgNode = svgRef.current?.querySelector("svg");
        if (svgNode) {
          const serializer = new XMLSerializer();
          const svgString = serializer.serializeToString(svgNode);
          const svg64 = btoa(unescape(encodeURIComponent(svgString)));
          const image64 = "data:image/svg+xml;base64," + svg64;

          const img = new Image();
          img.src = image64;

          await new Promise((resolve, reject) => {
            img.onload = () => resolve();
            img.onerror = (err) => reject(err);
          });

          const canvas = document.createElement("canvas");
          canvas.width = img.width || 250;
          canvas.height = img.height || 250;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);

          blob = await new Promise((resolve) => canvas.toBlob((b) => resolve(b)));
        }
      } catch (err) {
        console.error("Failed to convert SVG to PNG blob", err);
        blob = null;
      }

      // call createUrl with form data as first arg and qr blob as second
      await fnCreateUrl({ ...formValues, user_id: user?.id }, blob);
    } catch (e) {
      const newErrors = {};
      e?.inner?.forEach((err) => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
    }
  };

  return (
    <Dialog
      defaultOpen={longLink}
      onOpenChange={(isOpen) => !isOpen && setSearchParams({})}
    >
      <DialogTrigger>
        <Button variant="destructive">Create New Link</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New</DialogTitle>
        </DialogHeader>

        {formValues.longUrl && (
          <div style={{ width: 250, height: 250 }}>
            <div ref={svgRef}>
              <QRCode value={formValues.longUrl} size={250} />
            </div>
          </div>
        )}

        <Input id="title" placeholder="Title" value={formValues.title} onChange={handleChange} />
        {errors.title && <Error message={errors.title} />}

        <Input id="longUrl" placeholder="Enter your Long URL" value={formValues.longUrl} onChange={handleChange} />
        {errors.longUrl && <Error message={errors.longUrl} />}

        <div className="flex items-center gap-2">
          <Card className="p-2">trimrr.in</Card> /
          <Input id="customUrl" placeholder="Custom URL (optional)" value={formValues.customUrl} onChange={handleChange} />
        </div>

        {error && <Error message={error.message} />}

        <DialogFooter>
          <Button disabled={loading} onClick={createNewLink} variant="destructive">
            {loading ? <BeatLoader size={10} color="white" /> : "Create"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default CreateLink;
