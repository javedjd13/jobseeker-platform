export default function RoleDashboardPage({
    params,
}: {
    params: { role: string };
}) {
    return (
        <div>
            <p>Welcome to the {params.role} dashboard 🎉</p>
        </div>
    );
}
