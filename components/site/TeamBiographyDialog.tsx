"use client";

import { useId, useRef } from "react";
import Image from "next/image";

interface TeamBiographyDialogProps {
  name: string;
  image: string;
  bio: string;
}

export function TeamBiographyDialog({ name, image, bio }: TeamBiographyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const closeDialog = () => dialogRef.current?.close();

  return (
    <>
      <button
        className="team-person-bio-trigger"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
      >
        Read biography
      </button>
      <dialog
        ref={dialogRef}
        className="team-bio-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        <div className="team-bio-dialog-card">
          <div className="team-bio-dialog-image">
            <Image src={image} alt={name} fill sizes="(max-width: 767px) 100vw, 280px" />
          </div>
          <div className="team-bio-dialog-content">
            <button
              className="team-bio-dialog-close"
              type="button"
              onClick={closeDialog}
              aria-label={`Close ${name}'s biography`}
            >
              ×
            </button>
            <p className="team-person-category">Senior researcher</p>
            <h2 id={titleId}>{name}</h2>
            <p className="team-bio-dialog-copy">{bio}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
