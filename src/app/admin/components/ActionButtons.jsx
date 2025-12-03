"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Trash2 } from "lucide-react";
import { rejectRequestDelete, rejectRequestUpdate } from "../actions";

export const ActionButtonsRequest = ({ id }) => {
  const [show, setShow] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef(null);
  const popupRef = useRef(null);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      top: rect.top + window.scrollY,
      left: rect.right + 10 + window.scrollX,
    });
    setShow((prev) => !prev);
  };

  // Close popup when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setShow(false);
      }
    };

    if (show) {
      document.addEventListener("mousedown", handleOutsideClick);
    } else {
      document.removeEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [show]);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={handleClick}
        className="text-red-600 font-semibold hover:underline focus:outline-none"
        aria-expanded={show}
        aria-haspopup="true"
      >
        Ditolak
      </button>

      {show &&
        createPortal(
          <div
            ref={popupRef}
            className="fixed z-50 bg-white border border-gray-300 rounded-md shadow-lg p-4 w-44 flex flex-col gap-3"
            style={{ top: position.top, left: position.left }}
            role="menu"
          >
            <button
              onClick={() => rejectRequestUpdate(id)}
              className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md focus:outline-none"
              role="menuitem"
            >
              <X size={16} />
              Urung
            </button>

            <button
              onClick={() => rejectRequestDelete(id)}
              className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-100 rounded-md focus:outline-none"
              role="menuitem"
            >
              <Trash2 size={16} />
              Delete
            </button>

            <button></button>
          </div>,
          document.body
        )}
    </>
  );
};
