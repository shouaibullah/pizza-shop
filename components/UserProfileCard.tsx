"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Edit2, Save, X, Shield, Settings, User } from "lucide-react";
import { ClerkUser, ProfileUpdateData } from "@/types/authSchema";
import { formatUserName, formatUserInitials, formatJoinDate } from "@/lib/authFormatters";

interface UserProfileCardProps {
  user: ClerkUser;
  onProfileUpdate?: (data: ProfileUpdateData) => void;
  onSignOut: () => void;
  isUpdating?: boolean;
}

export function UserProfileCard({ 
  user, 
  onProfileUpdate, 
  onSignOut,
  isUpdating = false 
}: UserProfileCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<ProfileUpdateData>({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email
  });

  const handleSave = () => {
    if (onProfileUpdate) {
      onProfileUpdate(editData);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email
    });
    setIsEditing(false);
  };

  return (
    <Card className="w-full max-w-2xl auth-card">
      <CardHeader className="text-center">
        <div className="flex flex-col items-center space-y-4">
          <Avatar className="w-20 h-20">
            <AvatarImage src={user.imageUrl} alt={formatUserName(user.firstName, user.lastName)} />
            <AvatarFallback className="text-lg">
              {formatUserInitials(user.firstName, user.lastName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">
              {formatUserName(user.firstName, user.lastName)}
            </CardTitle>
            <CardDescription className="flex items-center gap-2 mt-2">
              {user.email}
              {user.emailVerified && (
                <Badge variant="secondary" className="text-xs">
                  <Shield className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              )}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="personal" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="personal" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Personal
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Preferences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6 mt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Personal Information</h3>
              {!isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
              )}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  {isEditing ? (
                    <Input
                      id="firstName"
                      value={editData.firstName}
                      onChange={(e) => setEditData(prev => ({ ...prev, firstName: e.target.value }))}
                      className="auth-input focus:auth-input-focus"
                    />
                  ) : (
                    <p className="p-2 text-sm">{user.firstName}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  {isEditing ? (
                    <Input
                      id="lastName"
                      value={editData.lastName}
                      onChange={(e) => setEditData(prev => ({ ...prev, lastName: e.target.value }))}
                      className="auth-input focus:auth-input-focus"
                    />
                  ) : (
                    <p className="p-2 text-sm">{user.lastName}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData(prev => ({ ...prev, email: e.target.value }))}
                    className="auth-input focus:auth-input-focus"
                  />
                ) : (
                  <p className="p-2 text-sm">{user.email}</p>
                )}
              </div>

              {isEditing && (
                <div className="flex gap-2 pt-4">
                  <Button
                    onClick={handleSave}
                    disabled={isUpdating}
                    className="auth-button hover:auth-button-hover flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {isUpdating ? "Saving..." : "Save Changes"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    disabled={isUpdating}
                    className="flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </Button>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Member Since</Label>
              <p className="text-sm text-muted-foreground">
                {formatJoinDate(new Date(user.createdAt))}
              </p>
            </div>
          </TabsContent>

          <TabsContent value="security" className="space-y-6 mt-6">
            <h3 className="text-lg font-semibold">Security Settings</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Password</Label>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">••••••••</p>
                  <Button variant="outline" size="sm">
                    Change Password
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Two-Factor Authentication</Label>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Not enabled</p>
                  <Button variant="outline" size="sm">
                    Enable 2FA
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6 mt-6">
            <h3 className="text-lg font-semibold">Preferences</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive updates about your orders and account
                </p>
              </div>
              
              <div className="space-y-2">
                <Label>Marketing Communications</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified about new menu items and promotions
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <Separator className="my-6" />

        <div className="flex justify-center">
          <Button
            variant="destructive"
            onClick={onSignOut}
            className="w-full max-w-xs"
          >
            Sign Out
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}