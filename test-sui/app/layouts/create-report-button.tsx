"use client";

import { useState } from "react";
import { Badge, Button, Checkbox, Input, PortalModal, Select, Textarea } from "supa-ui";

export default function CreateReportButton() {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("Monthly workspace summary");
    const [period, setPeriod] = useState("30d");
    const [format, setFormat] = useState("pdf");
    const [notes, setNotes] = useState("");
    const [includeCharts, setIncludeCharts] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [lastCreated, setLastCreated] = useState<string | null>(null);

    const handleCreate = () => {
        if (!title.trim()) return;
        setSubmitting(true);
        window.setTimeout(() => {
            setSubmitting(false);
            setLastCreated(`${title.trim()} (${format.toUpperCase()})`);
            setOpen(false);
        }, 450);
    };

    return (
        <div className="flex items-center gap-2">
            {lastCreated && (
                <Badge variant="success" size="sm">
                    Created: {lastCreated}
                </Badge>
            )}
            <Button size="sm" onClick={() => setOpen(true)}>
                Create report
            </Button>

            <PortalModal
                open={open}
                onClose={() => setOpen(false)}
                size="md"
                title="Create report"
                description="Generate a shareable workspace report. Opens from the bottom using PortalModal."
                footer={
                    <>
                        <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button size="sm" loading={submitting} disabled={!title.trim()} onClick={handleCreate}>
                            Generate report
                        </Button>
                    </>
                }
            >
                <div className="flex flex-col gap-4">
                    <Input
                        label="Report title"
                        placeholder="e.g. Q4 performance overview"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        error={title.trim() ? undefined : "Report title is required."}
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Select
                            label="Date range"
                            value={period}
                            onChange={(event) => setPeriod(event.target.value)}
                            options={[
                                { value: "7d", label: "Last 7 days" },
                                { value: "30d", label: "Last 30 days" },
                                { value: "90d", label: "Last 90 days" },
                                { value: "ytd", label: "Year to date" }
                            ]}
                        />
                        <Select
                            label="Export format"
                            value={format}
                            onChange={(event) => setFormat(event.target.value)}
                            options={[
                                { value: "pdf", label: "PDF document" },
                                { value: "csv", label: "CSV spreadsheet" },
                                { value: "json", label: "JSON data" }
                            ]}
                        />
                    </div>
                    <Textarea
                        label="Notes"
                        placeholder="Optional summary or context for recipients..."
                        rows={3}
                        maxLength={240}
                        showCount
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                    />
                    <Checkbox
                        label="Include charts and visual metrics"
                        description="Embeds traffic, session and revenue graphs in the exported file."
                        checked={includeCharts}
                        onChange={(event) => setIncludeCharts(event.target.checked)}
                    />
                </div>
            </PortalModal>
        </div>
    );
}
