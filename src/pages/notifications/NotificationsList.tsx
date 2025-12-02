import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotificationsStore, NotificationType, NotificationPriority } from '@/stores/notifications.store';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Bell,
  Package,
  FileText,
  ShieldCheck,
  Calendar,
  CheckCheck,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case 'inventory':
      return <Package className="h-5 w-5" />;
    case 'claim':
      return <FileText className="h-5 w-5" />;
    case 'authorization':
      return <ShieldCheck className="h-5 w-5" />;
    case 'appointment':
      return <Calendar className="h-5 w-5" />;
  }
};

const getPriorityColor = (priority: NotificationPriority) => {
  switch (priority) {
    case 'urgent':
      return 'destructive';
    case 'high':
      return 'default';
    case 'medium':
      return 'secondary';
    case 'low':
      return 'outline';
  }
};

const getTypeLabel = (type: NotificationType) => {
  switch (type) {
    case 'inventory':
      return 'Inventory';
    case 'claim':
      return 'Claims';
    case 'authorization':
      return 'Authorization';
    case 'appointment':
      return 'Appointments';
  }
};

export default function NotificationsList() {
  const navigate = useNavigate();
  const {
    notifications,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
  } = useNotificationsStore();

  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const filteredNotifications = notifications.filter((notification) => {
    const matchesType = typeFilter === 'all' || notification.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || notification.priority === priorityFilter;
    return matchesType && matchesPriority;
  });

  const handleNotificationClick = (notification: any) => {
    markAsRead(notification.id);
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read);
  const notificationsByType = {
    inventory: notifications.filter(n => n.type === 'inventory').length,
    claim: notifications.filter(n => n.type === 'claim').length,
    authorization: notifications.filter(n => n.type === 'authorization').length,
    appointment: notifications.filter(n => n.type === 'appointment').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">
            Manage system alerts and notifications
          </p>
        </div>
        <div className="flex gap-2">
          {notifications.length > 0 && (
            <>
              <Button variant="outline" onClick={markAllAsRead}>
                <CheckCheck className="mr-2 h-4 w-4" />
                Mark All Read
              </Button>
              <Button variant="outline" onClick={clearAll}>
                <Trash2 className="mr-2 h-4 w-4" />
                Clear All
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.length}</div>
            <p className="text-xs text-muted-foreground">
              {unreadNotifications.length} unread
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Alerts</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notificationsByType.inventory}</div>
            <p className="text-xs text-muted-foreground">
              Low stock & reorder alerts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Claims & Auth</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {notificationsByType.claim + notificationsByType.authorization}
            </div>
            <p className="text-xs text-muted-foreground">
              Insurance related
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notificationsByType.appointment}</div>
            <p className="text-xs text-muted-foreground">
              Upcoming & reminders
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Notifications</CardTitle>
              <CardDescription>
                View and manage system notifications
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="inventory">Inventory</SelectItem>
                  <SelectItem value="claim">Claims</SelectItem>
                  <SelectItem value="authorization">Authorization</SelectItem>
                  <SelectItem value="appointment">Appointments</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Filter by priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="unread">
            <TabsList>
              <TabsTrigger value="unread">
                Unread ({unreadNotifications.length})
              </TabsTrigger>
              <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="unread" className="space-y-4 mt-4">
              {unreadNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCheck className="h-12 w-12 text-muted-foreground opacity-20" />
                  <p className="mt-4 text-sm text-muted-foreground">
                    No unread notifications
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {unreadNotifications
                    .filter(n => {
                      const matchesType = typeFilter === 'all' || n.type === typeFilter;
                      const matchesPriority = priorityFilter === 'all' || n.priority === priorityFilter;
                      return matchesType && matchesPriority;
                    })
                    .map((notification) => (
                      <Card key={notification.id} className="relative border-l-4 border-l-primary">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <div
                              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
                                notification.priority === 'urgent'
                                  ? 'bg-destructive/10 text-destructive'
                                  : notification.priority === 'high'
                                  ? 'bg-primary/10 text-primary'
                                  : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              {getNotificationIcon(notification.type)}
                            </div>

                            <div className="flex-1 space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs">
                                      {getTypeLabel(notification.type)}
                                    </Badge>
                                    <Badge variant={getPriorityColor(notification.priority)} className="text-xs">
                                      {notification.priority}
                                    </Badge>
                                  </div>
                                  <h3 className="mt-2 font-semibold">{notification.title}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    {notification.message}
                                  </p>
                                  <p className="mt-1 text-xs text-muted-foreground">
                                    {formatDistanceToNow(notification.timestamp, {
                                      addSuffix: true,
                                    })}
                                  </p>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                {notification.actionUrl && (
                                  <Button
                                    size="sm"
                                    onClick={() => handleNotificationClick(notification)}
                                  >
                                    <ExternalLink className="mr-2 h-3 w-3" />
                                    View Details
                                  </Button>
                                )}
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                >
                                  Mark as Read
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeNotification(notification.id)}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="all" className="space-y-4 mt-4">
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Bell className="h-12 w-12 text-muted-foreground opacity-20" />
                  <p className="mt-4 text-sm text-muted-foreground">
                    No notifications found
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredNotifications.map((notification) => (
                    <Card
                      key={notification.id}
                      className={`relative ${
                        !notification.read ? 'border-l-4 border-l-primary' : ''
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div
                            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
                              notification.priority === 'urgent'
                                ? 'bg-destructive/10 text-destructive'
                                : notification.priority === 'high'
                                ? 'bg-primary/10 text-primary'
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            {getNotificationIcon(notification.type)}
                          </div>

                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs">
                                    {getTypeLabel(notification.type)}
                                  </Badge>
                                  <Badge variant={getPriorityColor(notification.priority)} className="text-xs">
                                    {notification.priority}
                                  </Badge>
                                  {!notification.read && (
                                    <Badge variant="secondary" className="text-xs">
                                      New
                                    </Badge>
                                  )}
                                </div>
                                <h3 className="mt-2 font-semibold">{notification.title}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {notification.message}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                  {formatDistanceToNow(notification.timestamp, {
                                    addSuffix: true,
                                  })}
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              {notification.actionUrl && (
                                <Button
                                  size="sm"
                                  onClick={() => handleNotificationClick(notification)}
                                >
                                  <ExternalLink className="mr-2 h-3 w-3" />
                                  View Details
                                </Button>
                              )}
                              {!notification.read && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                >
                                  Mark as Read
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeNotification(notification.id)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
