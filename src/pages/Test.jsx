import React, { useState } from 'react';
import { 
  MessageCircle, 
  Send, 
  Users, 
  BarChart3, 
  Settings, 
  Phone, 
  Video, 
  Image, 
  FileText, 
  Bell,
  Activity,
  Zap,
  Mail,
  Globe,
  ChevronRight,
  Power,
  PowerOff
} from 'lucide-react';

const MultiChannelDashboard = () => {
  const [selectedChannel, setSelectedChannel] = useState('whatsapp');
  const [activeTab, setActiveTab] = useState('overview');

  // Channel configuration with their specific features and data
  const channels = {
    whatsapp: {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'bg-green-500',
      active: true,
      tabs: ['overview', 'messages', 'contacts', 'analytics', 'settings'],
      data: {
        overview: {
          totalMessages: 1250,
          activeChats: 45,
          responseRate: '98%',
          avgResponseTime: '2m 15s'
        },
        messages: [
          { id: 1, contact: 'John Doe', message: 'Hey, when can we schedule the meeting?', time: '10:30 AM', status: 'delivered' },
          { id: 2, contact: 'Sarah Smith', message: 'Thanks for the quick response!', time: '10:15 AM', status: 'read' },
          { id: 3, contact: 'Mike Johnson', message: 'Can you send me the product catalog?', time: '9:45 AM', status: 'delivered' }
        ],
        contacts: 234,
        features: ['Text Messages', 'Voice Messages', 'File Sharing', 'Group Chats', 'Status Updates']
      }
    },
    telegram: {
      name: 'Telegram',
      icon: Send,
      color: 'bg-blue-500',
      active: false,
      tabs: ['overview', 'channels', 'bots', 'analytics', 'settings'],
      data: {
        overview: {
          totalMessages: 0,
          activeChannels: 0,
          subscribers: 0,
          botInteractions: 0
        },
        channels: [],
        bots: [],
        features: ['Channels', 'Bots', 'Secret Chats', 'File Sharing (2GB)', 'Voice/Video Calls']
      }
    },
    // instagram: {
    //   name: 'Instagram',
    //   icon: Image,
    //   color: 'bg-pink-500',
    //   active: false,
    //   tabs: ['overview', 'direct', 'stories', 'analytics', 'settings'],
    //   data: {
    //     overview: {
    //       totalMessages: 0,
    //       storyViews: 0,
    //       followers: 0,
    //       engagement: '0%'
    //     },
    //     direct: [],
    //     stories: [],
    //     features: ['Direct Messages', 'Story Replies', 'Media Sharing', 'Voice Messages', 'Video Calls']
    //   }
    // },
    // email: {
    //   name: 'Email',
    //   icon: Mail,
    //   color: 'bg-red-500',
    //   active: false,
    //   tabs: ['overview', 'inbox', 'campaigns', 'analytics', 'settings'],
    //   data: {
    //     overview: {
    //       totalEmails: 0,
    //       openRate: '0%',
    //       clickRate: '0%',
    //       bounceRate: '0%'
    //     },
    //     inbox: [],
    //     campaigns: [],
    //     features: ['Email Campaigns', 'Autoresponders', 'Templates', 'Analytics', 'Segmentation']
    //   }
    // },
    website: {
      name: 'Other Chat',
      icon: Globe,
      color: 'bg-purple-500',
      active: false,
      tabs: ['overview', 'livechat', 'visitors', 'analytics', 'settings'],
      data: {
        overview: {
          activeVisitors: 0,
          totalChats: 0,
          conversionRate: '0%',
          avgSessionTime: '0m 0s'
        },
        livechat: [],
        visitors: [],
        features: ['Live Chat Widget', 'Visitor Tracking', 'Chat History', 'File Sharing', 'Screen Sharing']
      }
    }
  };

  const currentChannel = channels[selectedChannel];
  const currentTabData = currentChannel.data[activeTab];

  const toggleChannelStatus = (channelKey) => {
    if (channelKey === 'whatsapp') return; // WhatsApp is always active
    
    channels[channelKey].active = !channels[channelKey].active;
    // Force re-render by updating state
    setSelectedChannel(selectedChannel);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(currentTabData).map(([key, value]) => (
                <div key={key} className="bg-white rounded-lg p-6 shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="text-2xl font-bold text-gray-900">{value}</p>
                    </div>
                    <div className={`w-12 h-12 ${currentChannel.color} rounded-lg flex items-center justify-center`}>
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Channel Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {currentChannel.data.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'messages':
      case 'direct':
      case 'inbox':
        const messages = currentChannel.data.messages || [];
        return (
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Recent Messages</h3>
            </div>
            <div className="divide-y">
              {messages.length > 0 ? messages.map((msg) => (
                <div key={msg.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{msg.contact}</p>
                        <p className="text-sm text-gray-600">{msg.message}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{msg.time}</p>
                      <span className={`inline-block w-2 h-2 rounded-full ${
                        msg.status === 'read' ? 'bg-blue-500' : 'bg-gray-400'
                      }`}></span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center">
                  <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No messages yet. Activate this channel to start receiving messages.</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics Dashboard</h3>
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Analytics data will appear here once the channel is active</p>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Channel Settings</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Channel Status</h4>
                  <p className="text-sm text-gray-600">Enable or disable this communication channel</p>
                </div>
                <button
                  onClick={() => toggleChannelStatus(selectedChannel)}
                  disabled={selectedChannel === 'whatsapp'}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium ${
                    currentChannel.active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  } ${selectedChannel === 'whatsapp' ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-80'}`}
                >
                  {currentChannel.active ? (
                    <>
                      <Power className="w-4 h-4" />
                      <span>Active</span>
                    </>
                  ) : (
                    <>
                      <PowerOff className="w-4 h-4" />
                      <span>Inactive</span>
                    </>
                  )}
                </button>
              </div>
              
              <div className="pt-4 border-t">
                <h4 className="font-medium text-gray-900 mb-4">Notification Settings</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600" defaultChecked />
                    <span className="ml-2 text-sm text-gray-700">New message notifications</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                    <span className="ml-2 text-sm text-gray-700">Daily summary reports</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Content for {activeTab} will be displayed here</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        {/* Header */}
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-gray-900">Chat</h1>
          <p className="text-sm text-gray-600">Tilil Chat </p>
        </div>

        {/* Channel List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Channels
            </h2>
            <div className="space-y-2">
              {Object.entries(channels).map(([key, channel]) => {
                const IconComponent = channel.icon;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedChannel(key);
                      setActiveTab(channel.tabs[0]);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-1 rounded-lg text-left transition-colors ${
                      selectedChannel === key
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-6 h-6 ${channel.color} rounded-lg flex items-center justify-center ${
                      !channel.active && key !== 'whatsapp' ? 'opacity-50' : ''
                    }`}>
                      <IconComponent className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="font-medium text-sm">{channel.name}</span>
                      {!channel.active && (
                        <span className="block text-xs text-gray-500">Inactive</span>
                      )}
                    </div>
                    <div className={`w-2 h-2 rounded-full ${
                      channel.active ? 'bg-green-400' : 'bg-gray-400'
                    }`}></div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Channel Tabs */}
          <div className="p-4 border-t">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {currentChannel.name} Menu
            </h2>
            <div className="space-y-1">
              {currentChannel.tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                    activeTab === tab
                      ? 'bg-gray-100 text-gray-900 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="capitalize">{tab}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 ${currentChannel.color} rounded-lg flex items-center justify-center`}>
                <currentChannel.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {currentChannel.name}
                </h1>
                <div className="flex items-center space-x-2">
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    currentChannel.active ? 'bg-green-400' : 'bg-gray-400'
                  }`}></span>
                  <span className="text-sm text-gray-600 capitalize">
                    {activeTab} • {currentChannel.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>



        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default MultiChannelDashboard;