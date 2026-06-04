import { NextResponse } from 'next/server';
import { getDatabase, updateProject, getAnomalies, clearAnomalies } from '@/lib/db';

export async function GET() {
  const projects = getDatabase();
  const anomalies = getAnomalies();
  return NextResponse.json({
    projects,
    anomalies,
    summary: {
      totalProjects: projects.length,
      averageBsp: Math.round(projects.reduce((acc, curr) => acc + curr.bsp, 0) / projects.length),
      averageLoading: parseFloat((projects.reduce((acc, curr) => acc + curr.loadingFactor, 0) / projects.length).toFixed(3))
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, id, bsp, plc, css, previousBsp } = body;

    if (action === 'clear-anomalies') {
      clearAnomalies();
      return NextResponse.json({ message: 'Anomaly log cleared' });
    }

    if (!id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    const updates: any = {};
    if (bsp !== undefined) updates.bsp = Number(bsp);
    if (plc !== undefined) updates.plc = Number(plc);
    if (css !== undefined) updates.css = Number(css);
    if (previousBsp !== undefined) updates.previousBsp = Number(previousBsp);

    const updated = updateProject(id, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Project updated successfully', project: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
