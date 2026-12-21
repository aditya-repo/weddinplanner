"use client";

import { useCallback, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faWhatsapp,
  faXTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import {
  faLink,
  faShareNodes,
  faCheck,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

type Props = {
  title: string;
  url: string;
  description?: string;
};

type ShareTarget = {
  id: string;
  label: string;
  href: string;
  icon: typeof faFacebook;
  colorClass: string;
};

function buildTargets(title: string, url: string, description?: string): ShareTarget[] {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(description || title);

  return [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      icon: faWhatsapp,
      colorClass: "text-[#25D366] hover:opacity-80",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: faFacebook,
      colorClass: "text-[#1877F2] hover:opacity-80",
    },
    {
      id: "x",
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: faXTwitter,
      colorClass: "text-gray-900 hover:opacity-80",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: faLinkedin,
      colorClass: "text-[#0A66C2] hover:opacity-80",
    },
    {
      id: "email",
      label: "Email",
      href: `mailto:?subject=${encodedTitle}&body=${encodedText}%0A%0A${encodedUrl}`,
      icon: faEnvelope,
      colorClass: "text-main-dark hover:opacity-80",
    },
  ];
}

const iconBtnClass =
  "inline-flex h-8 w-8 items-center justify-center rounded transition";

export default function ArticleShare({ title, url, description }: Props) {
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const targets = buildTargets(title, url, description);

  useEffect(() => {
    setCanNativeShare(
      typeof navigator !== "undefined" && typeof navigator.share === "function"
    );
  }, []);

  const handleNativeShare = useCallback(async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title,
        text: description || title,
        url,
      });
    } catch {
      // User cancelled or share failed — ignore
    }
  }, [title, description, url]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }, [url]);

  return (
    <div
      className="flex flex-wrap items-center gap-0.5"
      role="group"
      aria-label="Share this article"
    >
      <span className="mr-1.5 text-sm text-gray-400">Share</span>

      {canNativeShare && (
        <button
          type="button"
          onClick={handleNativeShare}
          className={`${iconBtnClass} text-secondary hover:opacity-80`}
          aria-label="Share via device"
        >
          <FontAwesomeIcon icon={faShareNodes} className="h-3.5 w-3.5" />
        </button>
      )}

      {targets.map((target) => (
        <a
          key={target.id}
          href={target.href}
          target={target.id === "email" ? undefined : "_blank"}
          rel={target.id === "email" ? undefined : "noopener noreferrer"}
          aria-label={`Share on ${target.label}`}
          className={`${iconBtnClass} ${target.colorClass}`}
        >
          <FontAwesomeIcon icon={target.icon} className="h-3.5 w-3.5" />
        </a>
      ))}

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Link copied" : "Copy link"}
        className={`${iconBtnClass} ${copied ? "text-secondary" : "text-gray-600 hover:text-secondary"}`}
        title={copied ? "Copied" : "Copy link"}
      >
        <FontAwesomeIcon
          icon={copied ? faCheck : faLink}
          className="h-3.5 w-3.5"
        />
      </button>
    </div>
  );
}
