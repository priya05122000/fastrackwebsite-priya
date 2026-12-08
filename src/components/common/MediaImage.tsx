"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * next/image for pictures uploaded in the admin panel. If the file is missing or
 * fails to load the picture is left out, so the box behind it shows instead of a broken icon.
 */
export default function MediaImage(props: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed || !props.src) return null;
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through props
  return <Image {...props} onError={() => setFailed(true)} />;
}
