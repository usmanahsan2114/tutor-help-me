export default function SubjectPage({ params }: { params: { subject: string } }) {
  return (
    <div>
      <h1>Subject: {params.subject}</h1>
    </div>
  );
}
