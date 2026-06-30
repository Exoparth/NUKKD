import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput } from 'react-native';
import { CreditCard, ArrowUpRight, ArrowDownLeft, Clock, ShieldCheck, FileText } from 'lucide-react-native';

const TRANSACTIONS = [
  {
    id: 'tx-101',
    title: 'Marketplace: Sold Organic Seed Starter Pack',
    type: 'sale',
    amount: 45.00,
    status: 'completed',
    date: '2026-06-28',
  },
  {
    id: 'tx-102',
    title: 'Service Completed: Balcony Drip Installation',
    type: 'service_payout',
    amount: 120.00,
    status: 'completed',
    date: '2026-06-27',
  },
  {
    id: 'tx-103',
    title: 'Funds Withdrawal Request (To Bank)',
    type: 'withdrawal',
    amount: 250.00,
    status: 'completed',
    date: '2026-06-25',
  },
];

export default function LocalWallet({ user, onBackToFeed }) {
  const [currentView, setCurrentView] = useState('dashboard');
  const [clearedBalance, setClearedBalance] = useState(315.50);
  const [pendingBalance, setPendingBalance] = useState(35.00);

  // Settlement bank input
  const [upiId, setUpiId] = useState('nukkd.wallet@upi');

  const handleWithdrawal = () => {
    if (clearedBalance < 50) {
      alert('Minimum cleared balance threshold required is ₹50.');
      return;
    }
    setClearedBalance(0);
    alert('Withdrawal request dispatched HDFC payout processor.');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (currentView === 'dashboard') onBackToFeed();
            else setCurrentView('dashboard');
          }}
          style={styles.backBtn}
        >
          <Text style={styles.backBtnText}>BACK</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wallet & Ledger</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentView === 'dashboard' && (
          <View style={styles.screen}>
            {/* Balance Card */}
            <View style={styles.balanceCard}>
              <View style={styles.cardHeader}>
                <CreditCard size={14} color="#E2A980" />
                <Text style={styles.cardHeaderText}>Nukkd Payout Network</Text>
              </View>
              <Text style={styles.balanceTitle}>Available Balance</Text>
              <Text style={styles.balanceValue}>₹{clearedBalance.toFixed(2)}</Text>

              <View style={styles.subBalances}>
                <View>
                  <Text style={styles.subLabel}>PENDING ESCROW</Text>
                  <Text style={styles.subValue}>₹{pendingBalance.toFixed(2)}</Text>
                </View>
                <View>
                  <Text style={styles.subLabel}>LIFETIME INCOME</Text>
                  <Text style={styles.subValue}>₹650.00</Text>
                </View>
              </View>

              <View style={styles.cardActions}>
                <TouchableOpacity onPress={handleWithdrawal} style={styles.withdrawBtn}>
                  <ArrowUpRight size={12} color="#121212" />
                  <Text style={styles.withdrawBtnText}>WITHDRAW FUNDS</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setCurrentView('bank')} style={styles.bankLinkBtn}>
                  <Text style={styles.bankLinkText}>SETTLEMENT BANK</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Quick Actions grids */}
            <View style={styles.quickActionsGrid}>
              <TouchableOpacity onPress={() => setCurrentView('statements')} style={styles.quickActionCard}>
                <Clock size={16} color="#4A5D4E" />
                <Text style={styles.quickActionTitle}>Statements</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => alert('Tax summary PAN verified')} style={styles.quickActionCard}>
                <ShieldCheck size={16} color="#4A5D4E" />
                <Text style={styles.quickActionTitle}>PAN Summary</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => alert('No invoices pending')} style={styles.quickActionCard}>
                <FileText size={16} color="#4A5D4E" />
                <Text style={styles.quickActionTitle}>Invoices</Text>
              </TouchableOpacity>
            </View>

            {/* Recent Statement logs list */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Statements</Text>
              <View style={styles.statementList}>
                {TRANSACTIONS.map((tx) => {
                  const isCredit = tx.type !== 'withdrawal';
                  return (
                    <View key={tx.id} style={styles.txItem}>
                      <View style={styles.txLeft}>
                        {isCredit ? (
                          <ArrowDownLeft size={12} color="#047857" />
                        ) : (
                          <ArrowUpRight size={12} color="#4B5563" />
                        )}
                        <View>
                          <Text style={styles.txTitle}>{tx.title}</Text>
                          <Text style={styles.txDate}>{tx.date}</Text>
                        </View>
                      </View>
                      <Text style={[styles.txAmount, isCredit ? styles.amountGreen : styles.amountDark]}>
                        {isCredit ? '+' : '-' }₹{tx.amount.toFixed(2)}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
        )}

        {currentView === 'bank' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Linked Settlement Bank</Text>
            <View style={styles.formGroup}>
              <Text style={styles.label}>UPI ADDRESS FOR INSTANT SETTLEMENT</Text>
              <TextInput
                value={upiId}
                onChangeText={setUpiId}
                placeholder="e.g. nukkd.wallet@upi"
                placeholderTextColor="#12121240"
                style={styles.input}
              />
            </View>
            <TouchableOpacity onPress={() => { alert('UPI channels saved.'); setCurrentView('dashboard'); }} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>SAVE SETTLEMENT CHANNELS</Text>
            </TouchableOpacity>
          </View>
        )}

        {currentView === 'statements' && (
          <View style={styles.screen}>
            <Text style={styles.sectionTitle}>Transactions Ledger History</Text>
            {TRANSACTIONS.map((tx) => (
              <View key={tx.id} style={[styles.txItem, { borderBottomWidth: 1, borderBottomColor: '#1212120C', paddingVertical: 14 }]}>
                <View>
                  <Text style={styles.txTitle}>{tx.title}</Text>
                  <Text style={styles.txDate}>{tx.date}</Text>
                </View>
                <Text style={styles.txAmount}>₹{tx.amount.toFixed(2)}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  header: {
    flexDirection: 'row',
    height: 48,
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1212120C',
  },
  backBtn: {
    padding: 6,
  },
  backBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    fontFamily: 'Georgia',
    color: '#121212',
    marginLeft: 12,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  screen: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  balanceCard: {
    backgroundColor: '#2C4C38',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardHeaderText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#E2A980',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  balanceTitle: {
    fontSize: 10,
    color: '#E2ECE590',
    marginTop: 14,
    textTransform: 'uppercase',
  },
  balanceValue: {
    fontSize: 26,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    color: '#FDFCFB',
    marginTop: 4,
  },
  subBalances: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF15',
    paddingTop: 14,
  },
  subLabel: {
    fontSize: 7.5,
    color: '#E2ECE570',
    fontWeight: 'bold',
  },
  subValue: {
    fontSize: 11.5,
    fontWeight: 'bold',
    color: '#FDFCFB',
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  withdrawBtn: {
    flex: 1,
    backgroundColor: '#E2A980',
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    gap: 4,
  },
  withdrawBtnText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#121212',
  },
  bankLinkBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF15',
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFFFFF10',
  },
  bankLinkText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FDFCFB',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
    marginBottom: 20,
  },
  quickActionCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#12121210',
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#FDFCFB',
    gap: 4,
  },
  quickActionTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#121212',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#4A5D4E',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  statementList: {
    borderWidth: 1,
    borderColor: '#12121210',
    backgroundColor: '#FDFCFB',
  },
  txItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#12121205',
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  txTitle: {
    fontSize: 10.5,
    fontWeight: 'bold',
    color: '#121212',
  },
  txDate: {
    fontSize: 8.5,
    color: '#12121245',
    marginTop: 2,
  },
  txAmount: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  amountGreen: {
    color: '#047857',
  },
  amountDark: {
    color: '#121212',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#12121280',
    letterSpacing: 1,
    marginBottom: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#12121220',
    paddingVertical: 6,
    fontSize: 12,
    color: '#121212',
  },
  saveBtn: {
    height: 48,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  saveBtnText: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#FDFCFB',
    letterSpacing: 1,
  },
});
