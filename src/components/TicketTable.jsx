import React from 'react';
import { MoreHorizontal, MessageSquare, Paperclip, Clock } from 'lucide-react';

const tickets = [
  {
    id: '#TK-8421',
    customer: { name: 'Amelia Grant', email: 'amelia.g@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amelia' },
    subject: 'Unable to access premium dashboard features',
    status: 'In Progress',
    priority: 'High',
    agent: 'Sahil Manjhi',
    date: '2 hours ago',
    comments: 4,
    attachments: 2
  },
  {
    id: '#TK-8420',
    customer: { name: 'Robert Fox', email: 'robert.f@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert' },
    subject: 'Billing inquiry regarding last month subscription',
    status: 'Open',
    priority: 'Medium',
    agent: 'Unassigned',
    date: '5 hours ago',
    comments: 0,
    attachments: 1
  },
  {
    id: '#TK-8419',
    customer: { name: 'Jenny Wilson', email: 'jenny.w@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jenny' },
    subject: 'Feature request: API documentation for webhooks',
    status: 'Solved',
    priority: 'Low',
    agent: 'Jordan Lee',
    date: '1 day ago',
    comments: 12,
    attachments: 0
  },
  {
    id: '#TK-8418',
    customer: { name: 'Cody Fisher', email: 'cody.f@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cody' },
    subject: 'Fatal error on mobile app checkout page',
    status: 'Open',
    priority: 'Urgent',
    agent: 'Unassigned',
    date: 'Just now',
    comments: 2,
    attachments: 3
  },
  {
    id: '#TK-8417',
    customer: { name: 'Esther Howard', email: 'esther.h@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Esther' },
    subject: 'Change of shipping address for order #4492',
    status: 'In Progress',
    priority: 'Medium',
    agent: 'Sahil Manjhi',
    date: '3 hours ago',
    comments: 1,
    attachments: 0
  }
];

const StatusBadge = ({ status }) => {
  const styles = {
    'Open': 'bg-blue-50 text-blue-600 border-blue-100',
    'In Progress': 'bg-amber-50 text-amber-600 border-amber-100',
    'Solved': 'bg-emerald-50 text-emerald-600 border-emerald-100',
    'Closed': 'bg-slate-50 text-slate-600 border-slate-100'
  };
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${styles[status]}`}>
      {status}
    </span>
  );
};

const PriorityIndicator = ({ priority }) => {
  const colors = {
    'Urgent': 'text-red-600',
    'High': 'text-orange-500',
    'Medium': 'text-blue-500',
    'Low': 'text-slate-400'
  };
  
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${priority === 'Urgent' ? 'bg-red-600 animate-pulse' : priority === 'High' ? 'bg-orange-500' : priority === 'Medium' ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
      <span className={`text-sm font-medium ${colors[priority]}`}>{priority}</span>
    </div>
  );
};

const TicketTable = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Subject</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Assigned Agent</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={ticket.customer.avatar} alt="" className="w-9 h-9 rounded-full bg-slate-100" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{ticket.customer.name}</p>
                      <p className="text-xs text-slate-500">{ticket.customer.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="max-w-xs md:max-w-md lg:max-w-sm">
                    <p className="text-sm font-medium text-slate-800 truncate mb-1">{ticket.subject}</p>
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="flex items-center gap-1 text-[11px]">
                        <MessageSquare size={12} />
                        {ticket.comments}
                      </div>
                      <div className="flex items-center gap-1 text-[11px]">
                        <Paperclip size={12} />
                        {ticket.attachments}
                      </div>
                      <div className="flex items-center gap-1 text-[11px]">
                        <Clock size={12} />
                        {ticket.date}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="px-6 py-4">
                  <PriorityIndicator priority={ticket.priority} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${ticket.agent === 'Unassigned' ? 'bg-slate-100 text-slate-400 border border-dashed border-slate-300' : 'bg-brand-100 text-brand-600'}`}>
                      {ticket.agent === 'Unassigned' ? '?' : ticket.agent.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className={`text-sm ${ticket.agent === 'Unassigned' ? 'text-slate-400 italic' : 'text-slate-700 font-medium'}`}>
                      {ticket.agent}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                    <MoreHorizontal size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
        <p className="text-sm text-slate-500">Showing 5 of 148 tickets</p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 text-sm font-medium text-slate-400 cursor-not-allowed">Previous</button>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg bg-brand-500 text-white text-xs font-bold transition-all">1</button>
            <button className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 text-xs font-bold transition-all">2</button>
            <button className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 text-xs font-bold transition-all">3</button>
          </div>
          <button className="px-3 py-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-all">Next</button>
        </div>
      </div>
    </div>
  );
};

export default TicketTable;
