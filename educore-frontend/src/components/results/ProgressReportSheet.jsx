import SchoolReportHeader from "@/components/results/SchoolReportHeader";

function ProgressReportSheet({ report, numberInClass }) {
    if (!report) return null;

    return (
        <div className="progress-report-sheet">
            <SchoolReportHeader />
            <div className="progress-report-title">STUDENT'S PROGRESS REPORT</div>
            <div className="progress-report-meta">
                <div><strong>NAME:</strong> {report.student?.name || "-"}</div>
                <div><strong>ADMISSION NO.:</strong> {report.student?.admission_number || "-"}</div>
                <div><strong>CLASS:</strong> {report.student?.class_name || "-"}</div>
                <div><strong>ARM:</strong> {report.student?.arm_name || "-"}</div>
                <div><strong>SESSION:</strong> {report.academic?.session_name || "-"}</div>
                <div><strong>TERM:</strong> {report.academic?.term_name || "-"}</div>
            </div>
            <div className="progress-report-section-heading">COGNITIVE ABILITY / ACADEMIC PERFORMANCE</div>
            <table className="progress-report-table progress-report-subjects">
                <thead><tr><th>S/N</th><th>SUBJECTS</th><th>CA</th><th>EXAM</th><th>TOTAL</th><th>GRADE</th><th>REMARKS</th></tr></thead>
                <tbody>
                    {(report.results || []).map((item, index) => (
                        <tr key={`${item.subject_name}-${index}`}>
                            <td>{index + 1}</td><td className="subject-name">{item.subject_name}</td>
                            <td>{item.ca_score ?? "-"}</td><td>{item.exam_score ?? "-"}</td>
                            <td>{item.total_score ?? "-"}</td><td>{item.grade || "-"}</td><td>{item.remark || "-"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="progress-report-summary">
                <div><strong>NUMBER OF SUBJECTS:</strong> {report.summary?.number_of_subjects ?? report.results?.length ?? 0}</div>
                <div><strong>TOTAL SCORE:</strong> {report.summary?.total_score ?? "-"}</div>
                <div><strong>AVERAGE:</strong> {Number(report.summary?.average_score ?? 0).toFixed(2)}%</div>
                <div><strong>NO. IN CLASS:</strong> {numberInClass ?? "-"}</div>
            </div>
            <div className="progress-report-assessments">
                <div>
                    <div className="progress-report-section-heading">AFFECTIVE AREAS</div>
                    <table className="progress-report-table">
                        <thead><tr><th>BEHAVIOUR</th><th>RATING</th></tr></thead>
                        <tbody>{["Punctuality", "Neatness", "Honesty", "Cooperation", "Attentiveness", "Attitude to work", "Perseverance", "Leadership", "Emotional stability"].map(label => <tr key={label}><td>{label}</td><td></td></tr>)}</tbody>
                    </table>
                </div>
                <div>
                    <div className="progress-report-section-heading">PSYCHOMOTOR SKILLS</div>
                    <table className="progress-report-table">
                        <thead><tr><th>SKILL</th><th>RATING</th></tr></thead>
                        <tbody>{["Handwriting", "Verbal fluency", "Games and sports", "Drawing and painting", "Tool handling"].map(label => <tr key={label}><td>{label}</td><td></td></tr>)}</tbody>
                    </table>
                </div>
            </div>
            <div className="progress-report-comments">
                <div><strong>CLASS TEACHER'S COMMENT:</strong><span></span></div>
                <div><strong>PRINCIPAL'S COMMENT:</strong><span></span></div>
                <div><strong>VERDICT / NEXT CLASS:</strong><span></span></div>
            </div>
            <div className="progress-report-signatures">
                <div><span></span><strong>CLASS TEACHER'S SIGNATURE &amp; DATE</strong></div>
                <div><span></span><strong>PRINCIPAL'S SIGNATURE &amp; DATE</strong></div>
            </div>
            <p className="progress-report-generated">Generated electronically by EduProw</p>
        </div>
    );
}

export default ProgressReportSheet;
