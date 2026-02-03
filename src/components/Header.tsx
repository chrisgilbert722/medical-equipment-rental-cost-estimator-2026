export default function Header() {
    return (
        <header style={{ marginBottom: 'var(--space-6)', textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Medical Equipment Rental Cost Estimator 2026
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
                Estimate rental costs for wheelchairs, hospital beds, oxygen equipment, and more
            </p>
        </header>
    );
}
