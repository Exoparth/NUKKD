import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Dimensions 
} from 'react-native';
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  MapPin, 
  MessageCircle, 
  ChevronRight
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

export const MyActivitiesView = ({
  joinedIds,
  hostedIds,
  activities,
  onSelectActivity,
  onOpenChat,
  onBack
}) => {
  const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming' | 'hosting' | 'completed' | 'calendar'
  const [selectedCalendarDay, setSelectedCalendarDay] = useState(5); // Default Sunday July 5th

  const joinedActivities = activities.filter(act => joinedIds.includes(act.id));
  const hostedActivities = activities.filter(act => hostedIds.includes(act.id));

  // July 2026 starts on Wednesday (offset = 3)
  const daysInJuly = 31;
  const startOffset = 3; 

  const calendarActivitiesMap = {
    1: ['act3'],
    4: ['act2', 'act7'],
    5: ['act1', 'act4', 'act6', 'act8'],
    12: ['act1']
  };

  const renderCalendarDays = () => {
    const gridItems = [];
    // empty offset blocks
    for (let i = 0; i < startOffset; i++) {
      gridItems.push(<View key={`empty-${i}`} style={styles.emptyDayBox} />);
    }

    // actual days
    for (let day = 1; day <= daysInJuly; day++) {
      const dayActivities = calendarActivitiesMap[day] || [];
      const hasEvents = dayActivities.length > 0;
      const isSelected = selectedCalendarDay === day;

      gridItems.push(
        <TouchableOpacity
          key={`day-${day}`}
          onPress={() => setSelectedCalendarDay(day)}
          style={[
            styles.dayBox,
            isSelected ? styles.dayBoxSelected : null,
            (hasEvents && !isSelected) ? styles.dayBoxEvent : null
          ]}
        >
          <Text style={[
            styles.dayBoxText,
            isSelected ? styles.dayBoxTextSelected : null,
            (hasEvents && !isSelected) ? styles.dayBoxTextEvent : null
          ]}>
            {day}
          </Text>
          {hasEvents && !isSelected && <View style={styles.eventMarkerDot} />}
        </TouchableOpacity>
      );
    }

    return gridItems;
  };

  return (
    <View style={styles.mainContainer}>
      {/* HEADER BAR */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <ArrowLeft size={20} color="#374151" />
          </TouchableOpacity>
          <View style={{ alignItems: 'flex-start' }}>
            <Text style={styles.headerTitle}>My Activities</Text>
            <Text style={styles.headerSubtitle}>Track and manage your scheduled community slots</Text>
          </View>
        </View>
      </View>

      {/* CORE MATERIAL TABS */}
      <View style={styles.tabsRow}>
        <TouchableOpacity 
          onPress={() => setActiveTab('upcoming')}
          style={[styles.tabBtn, activeTab === 'upcoming' ? styles.tabBtnActive : null]}
        >
          <Text style={[styles.tabBtnText, activeTab === 'upcoming' ? styles.tabBtnTextActive : null]}>
            Joined ({joinedActivities.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setActiveTab('hosting')}
          style={[styles.tabBtn, activeTab === 'hosting' ? styles.tabBtnActive : null]}
        >
          <Text style={[styles.tabBtnText, activeTab === 'hosting' ? styles.tabBtnTextActive : null]}>
            Hosting ({hostedActivities.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setActiveTab('completed')}
          style={[styles.tabBtn, activeTab === 'completed' ? styles.tabBtnActive : null]}
        >
          <Text style={[styles.tabBtnText, activeTab === 'completed' ? styles.tabBtnTextActive : null]}>
            Completed
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setActiveTab('calendar')}
          style={[styles.tabBtn, activeTab === 'calendar' ? styles.tabBtnActive : null, { flexDirection: 'row', gap: 3 }]}
        >
          <CalendarIcon size={12} color={activeTab === 'calendar' ? '#2563EB' : '#6B7280'} />
          <Text style={[styles.tabBtnText, activeTab === 'calendar' ? styles.tabBtnTextActive : null]}>
            Cal
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* CALENDAR VIEW GRID */}
        {activeTab === 'calendar' && (
          <View style={{ gap: 16 }}>
            <View style={styles.calendarCard}>
              <View style={styles.calHeaderRow}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <CalendarIcon size={16} color="#2563EB" />
                  <Text style={styles.calMonthText}>July 2026</Text>
                </View>
                <View style={styles.calTag}><Text style={styles.calTagText}>Noida West</Text></View>
              </View>

              {/* Days Header */}
              <View style={styles.calDaysRow}>
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                  <Text key={d} style={styles.calDayLabel}>{d}</Text>
                ))}
              </View>

              {/* Days Grid */}
              <View style={styles.calGrid}>
                {renderCalendarDays()}
              </View>
            </View>

            {/* List activities for selected date */}
            <Text style={styles.sectionHeading}>Activities on July {selectedCalendarDay}, 2026</Text>
            <View style={{ gap: 10 }}>
              {selectedCalendarDay && calendarActivitiesMap[selectedCalendarDay] ? (
                activities
                  .filter(act => calendarActivitiesMap[selectedCalendarDay].includes(act.id))
                  .map(act => (
                    <TouchableOpacity
                      key={act.id}
                      onPress={() => onSelectActivity(act)}
                      style={styles.cardBtn}
                    >
                      <Image source={{ uri: act.banner }} style={styles.cardBtnImg} />
                      <View style={{ flex: 1, alignItems: 'flex-start' }}>
                        <Text style={styles.cardBtnTitle} numberOfLines={1}>{act.title}</Text>
                        <Text style={styles.cardBtnLoc} numberOfLines={1}>{act.locationName}</Text>
                        <Text style={styles.cardBtnTime}>{act.time.split(' - ')[0]}</Text>
                      </View>
                      <ChevronRight size={16} color="#9CA3AF" />
                    </TouchableOpacity>
                  ))
              ) : (
                <View style={styles.emptyCard}><Text style={styles.emptyCardText}>No events or matches scheduled for this date.</Text></View>
              )}
            </View>
          </View>
        )}

        {/* JOINED TAB */}
        {activeTab === 'upcoming' && (
          <View style={{ gap: 12 }}>
            {joinedActivities.length === 0 ? (
              <View style={styles.emptyPlaceholderCard}>
                <Text style={{ fontSize: 24 }}>🚴</Text>
                <Text style={styles.emptyPlaceholderTitle}>You haven't joined any activities</Text>
                <Text style={styles.emptyPlaceholderDesc}>Browse the main screen, join matches or workshops happening around Noida.</Text>
              </View>
            ) : (
              joinedActivities.map((act) => (
                <TouchableOpacity
                  key={act.id}
                  onPress={() => onSelectActivity(act)}
                  style={styles.activityListItem}
                >
                  <View style={styles.listItemTop}>
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                      <View style={styles.listCatBadge}><Text style={styles.listCatBadgeText}>{act.category}</Text></View>
                      <Text style={styles.listItemTitleText} numberOfLines={1}>{act.title}</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                        <MapPin size={12} color="#2563EB" />
                        <Text style={styles.listItemLocText} numberOfLines={1}>{act.locationName.split(', ')[0]}</Text>
                      </View>
                    </View>
                    <Image source={{ uri: act.banner }} style={styles.listItemBanner} />
                  </View>

                  <View style={styles.listItemBottom}>
                    <View style={styles.listTimeBadge}>
                      <Text style={styles.listTimeText}>🕒 {act.date.split(', ')[0]} • {act.time.split(' - ')[0]}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => onOpenChat(act.id)}
                      style={styles.chatActionBtn}
                    >
                      <MessageCircle size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
                      <Text style={styles.chatActionBtnText}>Group Chat</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        {/* HOSTING TAB */}
        {activeTab === 'hosting' && (
          <View style={{ gap: 12 }}>
            {hostedActivities.length === 0 ? (
              <View style={styles.emptyPlaceholderCard}>
                <Text style={{ fontSize: 24 }}>📢</Text>
                <Text style={styles.emptyPlaceholderTitle}>You are not hosting any activities</Text>
                <Text style={styles.emptyPlaceholderDesc}>Tap the "+" button on home screen to organize cricket matches, open mics, or yoga classes!</Text>
              </View>
            ) : (
              hostedActivities.map((act) => (
                <TouchableOpacity
                  key={act.id}
                  onPress={() => onSelectActivity(act)}
                  style={styles.activityListItem}
                >
                  <View style={styles.listItemTop}>
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                      <View style={[styles.listCatBadge, { backgroundColor: '#ECFDF5' }]}><Text style={[styles.listCatBadgeText, { color: '#059669' }]}>Host Admin</Text></View>
                      <Text style={styles.listItemTitleText} numberOfLines={1}>{act.title}</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                        <MapPin size={12} color="#2563EB" />
                        <Text style={styles.listItemLocText} numberOfLines={1}>{act.locationName.split(', ')[0]}</Text>
                      </View>
                    </View>
                    <Image source={{ uri: act.banner }} style={styles.listItemBanner} />
                  </View>

                  <View style={styles.listItemBottom}>
                    <View style={styles.listTimeBadge}>
                      <Text style={styles.listTimeText}>🕒 {act.date.split(', ')[0]} • {act.time.split(' - ')[0]}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => onOpenChat(act.id)}
                      style={[styles.chatActionBtn, { backgroundColor: '#10B981' }]}
                    >
                      <MessageCircle size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
                      <Text style={styles.chatActionBtnText}>Manage Group</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        {/* COMPLETED PAST HISTORY */}
        {activeTab === 'completed' && (
          <View style={{ gap: 10 }}>
            <View style={styles.completedCard}>
              <View style={styles.checkCircleMini}><Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>✓</Text></View>
              <View style={{ flex: 1, alignItems: 'flex-start' }}>
                <Text style={styles.completedTitle} numberOfLines={1}>🏸 Midweek Badminton Doubles</Text>
                <Text style={styles.completedMeta}>June 24, 2026 • Noida Stadium Turf</Text>
              </View>
              <View style={styles.completedBadge}><Text style={styles.completedBadgeText}>Completed</Text></View>
            </View>

            <View style={styles.completedCard}>
              <View style={styles.checkCircleMini}><Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>✓</Text></View>
              <View style={{ flex: 1, alignItems: 'flex-start' }}>
                <Text style={styles.completedTitle} numberOfLines={1}>📸 Photography Walk Noida</Text>
                <Text style={styles.completedMeta}>June 18, 2026 • Sector 137 Park</Text>
              </View>
              <View style={styles.completedBadge}><Text style={styles.completedBadgeText}>Completed</Text></View>
            </View>
          </View>
        )}

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 1,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabBtnActive: {
    borderBottomColor: '#2563EB',
  },
  tabBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#6B7280',
  },
  tabBtnTextActive: {
    color: '#2563EB',
  },
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
  },
  calHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  calMonthText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#1F2937',
  },
  calTag: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  calTagText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  calDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  calDayLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#9CA3AF',
    width: 32,
    textAlign: 'center',
  },
  calGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 4,
  },
  emptyDayBox: {
    width: (width - 60 - 24) / 7,
    height: 36,
  },
  dayBox: {
    width: (width - 60 - 24) / 7,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dayBoxSelected: {
    backgroundColor: '#2563EB',
  },
  dayBoxEvent: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  dayBoxText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  dayBoxTextSelected: {
    color: '#FFFFFF',
  },
  dayBoxTextEvent: {
    color: '#2563EB',
  },
  eventMarkerDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#2563EB',
    position: 'absolute',
    bottom: 3,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '950',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 18,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  cardBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardBtnImg: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  cardBtnTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  cardBtnLoc: {
    fontSize: 8.5,
    color: '#9CA3AF',
    marginTop: 1,
  },
  cardBtnTime: {
    fontSize: 8.5,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  emptyCardText: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  emptyPlaceholderCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  emptyPlaceholderTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
  },
  emptyPlaceholderDesc: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 2,
    lineHeight: 13,
  },
  activityListItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 24,
    padding: 14,
    gap: 12,
  },
  listItemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  listCatBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  listCatBadgeText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  listItemTitleText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#111827',
    marginTop: 6,
  },
  listItemLocText: {
    fontSize: 10,
    color: '#6B7280',
  },
  listItemBanner: {
    width: 56,
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F3F4F6',
  },
  listItemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  listTimeBadge: {
    backgroundColor: 'rgba(37,99,235,0.05)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  listTimeText: {
    fontSize: 9,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  chatActionBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatActionBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  completedCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkCircleMini: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#374151',
  },
  completedMeta: {
    fontSize: 9,
    color: '#9CA3AF',
    marginTop: 2,
  },
  completedBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  completedBadgeText: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: '#10B981',
  }
});
