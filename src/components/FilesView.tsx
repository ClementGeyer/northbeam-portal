"use client";

import { useCallback, useEffect, useState } from "react";
import { usePortal, type FileFilter } from "@/context/PortalContext";
import { fileCategories, files, formatDate, formatFileSize, type ProjectFile } from "@/data/portalData";
import { CheckIcon, CloseIcon, EyeIcon, FileTypeIcon, LinkIcon, SearchIcon } from "./portal/PortalIcons";
import { Schematic, schematicForFile } from "./portal/Schematic";
import { useDialog } from "./portal/useDialog";
import styles from "./PortalViews.module.css";

const filters: FileFilter[] = ["All", ...fileCategories];

const shareLinkFor = (file: ProjectFile) => `https://portal.ateliermoreau.example/s/${file.id}-${file.version}`;

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path below.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function FilePreviewModal({ file, onClose }: { file: ProjectFile; onClose: () => void }) {
  const { showToast } = usePortal();
  const dialogRef = useDialog<HTMLDivElement>(true, onClose);
  const [copied, setCopied] = useState(false);
  const titleId = "file-preview-title";
  const shareUrl = shareLinkFor(file);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onCopy = async () => {
    const ok = await copyText(shareUrl);
    if (ok) {
      setCopied(true);
      showToast("Share link copied to clipboard", "success");
    } else {
      showToast("Couldn’t access the clipboard — copy the link manually", "warning");
    }
  };

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.modalWrap}>
        <div
          ref={dialogRef}
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
        >
          <header className={styles.dialogHeader}>
            <div>
              <p className={styles.dialogEyebrow}>
                {file.category} · {file.version}
              </p>
              <h2 className={styles.dialogTitle} id={titleId}>
                {file.name}
              </h2>
            </div>
            <button type="button" className={styles.iconButton} onClick={onClose} aria-label="Close file preview">
              <CloseIcon />
            </button>
          </header>

          <div className={styles.dialogBody}>
            <div className={styles.previewFrame}>
              <Schematic kind={schematicForFile(file)} label={`Schematic preview of ${file.name}`} />
            </div>

            <dl className={styles.metaList}>
              <div>
                <dt>Category</dt>
                <dd>{file.category}</dd>
              </div>
              <div>
                <dt>Version</dt>
                <dd className={styles.mono}>{file.version}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd className={styles.mono}>{formatFileSize(file.sizeBytes)}</dd>
              </div>
              <div>
                <dt>Updated</dt>
                <dd className={styles.mono}>{formatDate(file.updatedOn)}</dd>
              </div>
              <div>
                <dt>Updated by</dt>
                <dd>{file.updatedBy}</dd>
              </div>
            </dl>

            <div className={styles.shareRow}>
              <label htmlFor="file-share-url" className="visually-hidden">
                Share link
              </label>
              <input
                id="file-share-url"
                className={`${styles.input} ${styles.shareUrl}`}
                value={shareUrl}
                readOnly
                onFocus={(event) => event.currentTarget.select()}
              />
              <button
                type="button"
                className={`${styles.button} ${copied ? styles.copied : styles.buttonPrimary}`}
                onClick={onCopy}
                data-autofocus
              >
                {copied ? <CheckIcon size={15} /> : <LinkIcon size={15} />}
                {copied ? "Copied" : "Copy Share Link"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function FilesView() {
  const { fileFilter, setFileFilter } = usePortal();
  const [query, setQuery] = useState("");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const closePreview = useCallback(() => setPreviewId(null), []);

  const needle = query.trim().toLowerCase();
  const visible = files
    .filter((f) => fileFilter === "All" || f.category === fileFilter)
    .filter((f) => !needle || f.name.toLowerCase().includes(needle) || f.category.toLowerCase().includes(needle));

  const preview = previewId ? files.find((f) => f.id === previewId) : undefined;

  return (
    <div className={styles.view}>
      <div className={styles.toolbar}>
        <div className={styles.pills} role="group" aria-label="Filter files by category">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={styles.pill}
              aria-pressed={fileFilter === f}
              onClick={() => setFileFilter(f)}
            >
              {f}
              <span className={styles.pillCount}>
                {f === "All" ? files.length : files.filter((file) => file.category === f).length}
              </span>
            </button>
          ))}
        </div>
        <div className={styles.search}>
          <SearchIcon className={styles.searchIcon} size={15} />
          <label className="visually-hidden" htmlFor="file-search">
            Search files
          </label>
          <input
            id="file-search"
            className={styles.input}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search files"
            autoComplete="off"
          />
        </div>
      </div>

      <p className={styles.resultCount} aria-live="polite">
        Showing {visible.length} of {files.length} files
      </p>

      {visible.length ? (
        <ul className={`${styles.card} ${styles.fileList}`}>
          {visible.map((file) => (
            <li key={file.id} className={styles.fileRow}>
              <span className={styles.fileIcon}>
                <FileTypeIcon type={file.iconType} size={34} />
              </span>
              <div>
                <p className={styles.fileName}>{file.name}</p>
                <div className={styles.fileMeta}>
                  <span className={styles.tag}>{file.category}</span>
                  <span className={styles.version}>{file.version}</span>
                  <span className={styles.mono}>{formatFileSize(file.sizeBytes)}</span>
                  <span>
                    Updated{" "}
                    <time className={styles.mono} dateTime={file.updatedOn}>
                      {formatDate(file.updatedOn)}
                    </time>
                  </span>
                </div>
              </div>
              <button
                type="button"
                className={styles.button}
                onClick={() => setPreviewId(file.id)}
                aria-haspopup="dialog"
                aria-label={`Preview ${file.name}`}
              >
                <EyeIcon size={15} />
                Preview
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>No files match your filters.</p>
      )}

      {preview ? <FilePreviewModal file={preview} onClose={closePreview} /> : null}
    </div>
  );
}
