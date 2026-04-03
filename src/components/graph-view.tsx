'use client';

import { useEffect, useRef, useCallback } from 'react';
import * as d3 from 'd3';
import type { DependencyNode } from '@/lib/types';
import { SCOPE_COLORS, ALL_SCOPES } from '@/lib/constants';

interface GraphNode extends d3.SimulationNodeDatum {
  id: string;
  groupId: string;
  artifactId: string;
  version: string;
  scope: string;
  type: string;
  childCount: number;
  depth: number;
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  id: string;
}

interface GraphViewProps {
  root: DependencyNode;
}

function flattenTree(root: DependencyNode) {
  const nodes: GraphNode[] = [];
  const links: GraphLink[] = [];
  const nodeMap = new Map<string, GraphNode>();

  function walk(n: DependencyNode) {
    const key = n.groupId ? `${n.groupId}:${n.artifactId}` : n.artifactId;
    if (!nodeMap.has(key)) {
      const node: GraphNode = {
        id: key,
        groupId: n.groupId,
        artifactId: n.artifactId,
        version: n.version,
        scope: n.scope,
        type: n.type,
        childCount: n.children.length,
        depth: n.depth,
      };
      nodeMap.set(key, node);
      nodes.push(node);
    }
    for (const child of n.children) {
      const cKey = child.groupId
        ? `${child.groupId}:${child.artifactId}`
        : child.artifactId;
      walk(child);
      if (!links.some((l) => l.source === key && l.target === cKey)) {
        links.push({ source: key, target: cKey, id: `${key}->${cKey}` });
      }
    }
  }

  walk(root);
  return { nodes, links };
}

export function GraphView({ root }: GraphViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | undefined>(
    undefined,
  );

  useEffect(() => {
    const container = containerRef.current;
    const svgEl = svgRef.current;
    if (!container || !svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const width = container.clientWidth;
    const height = container.clientHeight;
    svg.attr('width', width).attr('height', height);

    const { nodes, links } = flattenTree(root);

    const g = svg.append('g');

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on('zoom', (e) => g.attr('transform', e.transform));
    svg.call(zoom);
    zoomRef.current = zoom;

    svg
      .append('defs')
      .append('marker')
      .attr('id', 'arrowhead')
      .attr('viewBox', '0 0 10 7')
      .attr('refX', 28)
      .attr('refY', 3.5)
      .attr('markerWidth', 8)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('polygon')
      .attr('points', '0 0, 10 3.5, 0 7')
      .attr('fill', '#3a3d4d');

    const simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink<GraphNode, GraphLink>(links)
          .id((d) => d.id)
          .distance(90)
          .strength(0.4),
      )
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(30))
      .force('x', d3.forceX(width / 2).strength(0.05))
      .force('y', d3.forceY(height / 2).strength(0.05));

    const link = g
      .append('g')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', '#2a2d3a')
      .attr('stroke-width', 1.2)
      .attr('marker-end', 'url(#arrowhead)');

    const nodeGroup = g
      .append('g')
      .selectAll<SVGGElement, GraphNode>('g')
      .data(nodes)
      .join('g')
      .call(
        d3
          .drag<SVGGElement, GraphNode>()
          .on('start', (e, d) => {
            if (!e.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (e, d) => {
            d.fx = e.x;
            d.fy = e.y;
          })
          .on('end', (e, d) => {
            if (!e.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          }),
      );

    nodeGroup
      .append('circle')
      .attr('r', (d) => (d.depth === 0 ? 16 : d.childCount > 0 ? 11 : 8))
      .attr('fill', (d) =>
        d.depth === 0
          ? '#6c5ce7'
          : SCOPE_COLORS[d.scope as keyof typeof SCOPE_COLORS] ?? '#666',
      )
      .attr('stroke', (d) => (d.depth === 0 ? '#a29bfe' : 'none'))
      .attr('stroke-width', 2)
      .attr('opacity', 0.9);

    nodeGroup
      .append('text')
      .text((d) =>
        d.artifactId.length > 20
          ? d.artifactId.slice(0, 18) + '..'
          : d.artifactId,
      )
      .attr('dy', (d) => (d.depth === 0 ? -22 : -16))
      .attr('text-anchor', 'middle')
      .attr('fill', '#e2e4ed')
      .attr('font-size', (d) => (d.depth === 0 ? 13 : 11))
      .attr('font-family', "'DM Sans', sans-serif")
      .attr('font-weight', (d) => (d.depth === 0 ? '700' : '500'));

    const tooltip = tooltipRef.current;

    nodeGroup
      .on('mouseover', function (_, d) {
        if (tooltip) {
          tooltip.innerHTML = `<strong>${d.groupId}:${d.artifactId}</strong><br>Version: ${d.version}${d.scope ? `<br>Scope: ${d.scope}` : ''}${d.type ? `<br>Type: ${d.type}` : ''}`;
          tooltip.style.opacity = '1';
        }
        d3.select(this)
          .select('circle')
          .attr('opacity', 1)
          .attr('stroke', '#a29bfe')
          .attr('stroke-width', 2);

        const scopeColor =
          SCOPE_COLORS[d.scope as keyof typeof SCOPE_COLORS] ?? '#6c5ce7';
        link
          .attr('stroke', (l) => {
            const src = l.source as GraphNode;
            const tgt = l.target as GraphNode;
            return src.id === d.id || tgt.id === d.id
              ? scopeColor
              : '#2a2d3a';
          })
          .attr('stroke-width', (l) => {
            const src = l.source as GraphNode;
            const tgt = l.target as GraphNode;
            return src.id === d.id || tgt.id === d.id ? 2.5 : 1.2;
          });
      })
      .on('mousemove', function (event) {
        if (tooltip) {
          tooltip.style.left = event.clientX + 14 + 'px';
          tooltip.style.top = event.clientY + 14 + 'px';
        }
      })
      .on('mouseout', function (_, d) {
        if (tooltip) tooltip.style.opacity = '0';
        d3.select(this)
          .select('circle')
          .attr('opacity', 0.9)
          .attr('stroke', d.depth === 0 ? '#a29bfe' : 'none');
        link.attr('stroke', '#2a2d3a').attr('stroke-width', 1.2);
      });

    simulation.on('tick', () => {
      link
        .attr('x1', (d) => (d.source as GraphNode).x!)
        .attr('y1', (d) => (d.source as GraphNode).y!)
        .attr('x2', (d) => (d.target as GraphNode).x!)
        .attr('y2', (d) => (d.target as GraphNode).y!);
      nodeGroup.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [root]);

  const handleZoomIn = useCallback(() => {
    if (svgRef.current && zoomRef.current) {
      d3.select(svgRef.current)
        .transition()
        .call(zoomRef.current.scaleBy, 1.3);
    }
  }, []);

  const handleZoomOut = useCallback(() => {
    if (svgRef.current && zoomRef.current) {
      d3.select(svgRef.current)
        .transition()
        .call(zoomRef.current.scaleBy, 0.7);
    }
  }, []);

  const handleFit = useCallback(() => {
    if (svgRef.current && zoomRef.current) {
      const w = svgRef.current.clientWidth;
      const h = svgRef.current.clientHeight;
      d3.select(svgRef.current)
        .transition()
        .call(
          zoomRef.current.transform,
          d3.zoomIdentity
            .translate(w / 2, h / 2)
            .scale(0.8)
            .translate(-w / 2, -h / 2),
        );
    }
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <svg ref={svgRef} className="w-full h-full" />

      <div
        ref={tooltipRef}
        className="fixed px-3.5 py-2.5 bg-[#1e2030] border border-app-border rounded-lg text-xs text-app-text pointer-events-none z-50 shadow-lg max-w-[350px] font-mono leading-relaxed opacity-0 transition-opacity"
      />

      <div className="absolute bottom-4 left-4 bg-app-surface border border-app-border rounded-[10px] p-3 px-4 text-xs z-10">
        <h4 className="font-semibold mb-2 text-app-muted text-[11px] uppercase tracking-wider">
          Scopes
        </h4>
        {ALL_SCOPES.map((scope) => (
          <div key={scope} className="flex items-center gap-2 py-0.5">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: SCOPE_COLORS[scope] }}
            />
            <span>{scope}</span>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 flex gap-1.5 z-10">
        <button onClick={handleZoomIn} className="btn-icon" title="Zoom in">
          +
        </button>
        <button onClick={handleZoomOut} className="btn-icon" title="Zoom out">
          &minus;
        </button>
        <button
          onClick={handleFit}
          className="btn-icon"
          title="Fit to screen"
        >
          &#8644;
        </button>
      </div>
    </div>
  );
}
