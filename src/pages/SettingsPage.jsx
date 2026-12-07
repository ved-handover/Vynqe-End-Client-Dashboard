import React, { memo } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/layout/PageHeader.jsx';
import { Card, CardBody } from '@/components/ui/Card.jsx';
import Button from '@/components/ui/Button.jsx';
import Toggle from '@/components/ui/Toggle.jsx';
import SelectInput from '@/components/ui/SelectInput.jsx';
import TextInput from '@/components/ui/TextInput.jsx';
import { useAppStore } from '@/context/appStore.js';

const SectionTitle = ({ children }) => (
  <div className="text-[14px] font-semibold text-gray-800 mb-4 pb-2.5 border-b border-[rgba(0,0,0,0.08)]">
    {children}
  </div>
);

const SettingsRow = memo(function SettingsRow({ label, desc, children }) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-[rgba(0,0,0,0.08)] last:border-0">
      <div>
        <div className="text-[13.5px] font-medium text-gray-800">{label}</div>
        {desc && <div className="text-[12px] text-gray-500 mt-0.5">{desc}</div>}
      </div>
      <div className="flex-shrink-0 ml-6">{children}</div>
    </div>
  );
});

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.24 } } };

export default function SettingsPage() {
  const showToast = useAppStore(s => s.showToast);

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <PageHeader title="Settings" subtitle="Platform configuration and preferences" />

      <div className="max-w-3xl space-y-5">

        {/* Access Control */}
        <motion.div variants={item}>
          <Card>
            <CardBody>
              <SectionTitle>Access Control</SectionTitle>
              <SettingsRow label="Multi-Factor Authentication" desc="Require MFA for all administrator accounts">
                <Toggle defaultOn label="MFA toggle" />
              </SettingsRow>
              <SettingsRow label="SSO Integration" desc="Enable single sign-on via enterprise identity provider">
                <Toggle defaultOn label="SSO toggle" />
              </SettingsRow>
              <SettingsRow label="Audit Access Logs" desc="Log all user access events for compliance review">
                <Toggle defaultOn label="Audit logs toggle" />
              </SettingsRow>
              <SettingsRow label="Role-Based Access Control" desc="Enforce RBAC for all platform sections">
                <Toggle defaultOn label="RBAC toggle" />
              </SettingsRow>
            </CardBody>
          </Card>
        </motion.div>

        {/* Preferences */}
        <motion.div variants={item}>
          <Card>
            <CardBody>
              <SectionTitle>Preferences</SectionTitle>
              <SettingsRow label="Organization Name" desc="Display name used across the platform">
                <TextInput
                  defaultValue="Vynqe Enterprise"
                  onChange={() => showToast('Preference saved')}
                  className="w-56"
                />
              </SettingsRow>
              <SettingsRow label="Default Time Zone" desc="Used for all timestamps and reports">
                <SelectInput onChange={() => showToast('Timezone updated')}>
                  <option>UTC</option>
                  <option>US/Eastern</option>
                  <option>US/Pacific</option>
                  <option>Europe/London</option>
                  <option>Asia/Kolkata</option>
                </SelectInput>
              </SettingsRow>
              <SettingsRow label="Dark Mode" desc="Switch interface to dark theme">
                <Toggle defaultOn={false} label="Dark mode" />
              </SettingsRow>
              <SettingsRow label="Dense Table View" desc="Compact row height in decision tables">
                <Toggle defaultOn={false} label="Dense table" />
              </SettingsRow>
            </CardBody>
          </Card>
        </motion.div>

        {/* Notification Rules */}
        <motion.div variants={item}>
          <Card>
            <CardBody>
              <SectionTitle>Notification Rules</SectionTitle>
              <SettingsRow label="High Severity Alerts" desc="Email + in-app notifications for High severity signals">
                <Toggle defaultOn label="High severity alerts" />
              </SettingsRow>
              <SettingsRow label="Medium Severity Alerts" desc="In-app notifications only for Medium severity signals">
                <Toggle defaultOn label="Medium severity alerts" />
              </SettingsRow>
              <SettingsRow label="Low Severity Alerts" desc="Digest summary for Low severity signals">
                <Toggle defaultOn={false} label="Low severity alerts" />
              </SettingsRow>
              <SettingsRow label="Weekly Stability Report" desc="Automatic email report every Monday at 9:00 AM">
                <Toggle defaultOn label="Weekly report" />
              </SettingsRow>
              <SettingsRow label="Notification Email" desc="Recipient for automated operational reports">
                <TextInput
                  defaultValue="pranav@vynqe.io"
                  onChange={() => showToast('Email updated')}
                  className="w-60"
                />
              </SettingsRow>

              <div className="mt-4 flex gap-2">
                <Button variant="primary" onClick={() => showToast('Settings saved successfully')}>
                  Save Changes
                </Button>
                <Button variant="secondary" onClick={() => showToast('Changes discarded')}>
                  Discard
                </Button>
              </div>
            </CardBody>
          </Card>
        </motion.div>

      </div>
    </motion.div>
  );
}
