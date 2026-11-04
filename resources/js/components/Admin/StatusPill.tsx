import type { Status } from '../../types/admin'
export default function StatusPill({ status }: { status:Status }) { return <span className={`cms-pill ${status.toLowerCase().replace(' ','-')}`}>{status}</span> }
