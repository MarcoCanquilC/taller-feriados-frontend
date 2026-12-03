import { Card, Skeleton } from '@mui/material'

function FeriadosSkeleton() {
  return (
    <section aria-labelledby="implementation-title" aria-busy="true">
      <h1 id="implementation-title" className="visually-hidden">Feriados nacionales</h1>
      <span className="visually-hidden" role="status">Cargando feriados…</span>
      <div aria-hidden="true">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div style={{ width: '100%', maxWidth: 400 }}>
            <Skeleton variant="rounded" height={40} sx={{ mb: 1 }} />
            <Skeleton width="85%" height={24} />
          </div>
          <Skeleton variant="rounded" width={140} height={40} />
        </div>
        {[0, 1].map((seccion) => (
          <Card key={seccion} variant="outlined" sx={{ mb: 4, p: { xs: 2, md: 3 } }}>
            <Skeleton width="60%" height={36} sx={{ maxWidth: 300 }} />
            <Skeleton width="80%" height={24} sx={{ mb: 3, maxWidth: 400 }} />
            <div className="row g-4">
              {[0, 1, 2, 3].map((tarjeta) => (
                <div className="col-12 col-md-6 col-xl-3" key={tarjeta}>
                  <Card variant="outlined" sx={{ p: 2, height: 270, display: 'flex', flexDirection: 'column' }}>
                    <Skeleton width="45%" height={24} sx={{ mb: 1 }} />
                    <Skeleton width="90%" height={32} />
                    <Skeleton width="65%" height={32} sx={{ mb: 1 }} />
                    <Skeleton width="85%" height={24} sx={{ mb: 2 }} />
                    <Skeleton variant="rounded" width={80} height={30} />
                    <Skeleton width={100} height={30} sx={{ mt: 'auto', alignSelf: 'flex-end' }} />
                  </Card>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default FeriadosSkeleton
