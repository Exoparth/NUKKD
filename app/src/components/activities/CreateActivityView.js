import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Image, 
  Alert,
  Dimensions
} from 'react-native';
import { 
  ArrowLeft, 
  Info, 
  CheckCircle, 
  Plus, 
  Trash2, 
  Upload,
  Eye,
  X
} from 'lucide-react-native';
import { ACTIVITY_CATEGORIES } from './MockData';

const { width } = Dimensions.get('window');

export const CreateActivityView = ({
  onBack,
  onSubmit
}) => {
  const [step, setStep] = useState(1);

  // Form Fields State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Sports');
  const [description, setDescription] = useState('');
  const [banner, setBanner] = useState('https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=80');
  const [date, setDate] = useState('Sunday, July 12, 2026');
  const [time, setTime] = useState('08:00 AM - 10:00 AM');
  const [startHour, setStartHour] = useState('08:00');
  const [locationName, setLocationName] = useState('');
  const [maxSpots, setMaxSpots] = useState(20);
  const [price, setPrice] = useState(0);
  const [genderRestriction, setGenderRestriction] = useState('Any'); // 'Any' | 'Men Only' | 'Women Only' | 'Family Friendly'
  const [difficulty, setDifficulty] = useState('None'); // 'Easy' | 'Medium' | 'Hard' | 'None'
  const [ageRestriction, setAgeRestriction] = useState('All Ages');
  const [duration, setDuration] = useState('2 hours');
  const [dressCode, setDressCode] = useState('Comfortable clothing');
  
  const [thingsToBring, setThingsToBring] = useState(['Water Bottle']);
  const [newThing, setNewThing] = useState('');
  const [rules, setRules] = useState(['Arrive 10 minutes early']);
  const [newRule, setNewRule] = useState('');

  const [isCreatedSuccess, setIsCreatedSuccess] = useState(false);

  // Custom Dropdown Open/Close helper
  const [isCatSelectorOpen, setIsCatSelectorOpen] = useState(false);
  const [isGenderSelectorOpen, setIsGenderSelectorOpen] = useState(false);
  const [isDiffSelectorOpen, setIsDiffSelectorOpen] = useState(false);

  const handleAddThing = () => {
    if (newThing.trim()) {
      setThingsToBring([...thingsToBring, newThing.trim()]);
      setNewThing('');
    }
  };

  const handleRemoveThing = (index) => {
    setThingsToBring(thingsToBring.filter((_, idx) => idx !== index));
  };

  const handleAddRule = () => {
    if (newRule.trim()) {
      setRules([...rules, newRule.trim()]);
      setNewRule('');
    }
  };

  const handleRemoveRule = (index) => {
    setRules(rules.filter((_, idx) => idx !== index));
  };

  const handleSubmitForm = () => {
    if (!title || !locationName || !description) {
      Alert.alert('Incomplete Form', 'Please fill out Title, Location and Description first!');
      return;
    }

    onSubmit({
      title,
      category,
      description,
      banner,
      date,
      time,
      startHour,
      locationName,
      maxSpots,
      price,
      genderRestriction,
      difficulty,
      ageRestriction,
      duration,
      languages: ['Hindi', 'English'],
      thingsToBring,
      dressCode,
      rules,
      weather: 'Perfect',
      cancellationPolicy: 'Free cancellation up to 12 hours prior.',
      gallery: [banner]
    });

    setIsCreatedSuccess(true);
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
            <Text style={styles.headerTitle}>Organize Activity</Text>
            <Text style={styles.headerSubtitle}>Step {step} of 3</Text>
          </View>
        </View>

        {/* wizard indicators */}
        <View style={styles.indicatorsRow}>
          {[1, 2, 3].map((s) => (
            <View 
              key={s} 
              style={[
                styles.indicatorDot,
                s === step ? styles.indicatorDotActive : null
              ]} 
            />
          ))}
        </View>
      </View>

      {isCreatedSuccess ? (
        <View style={styles.successWrapper}>
          <View style={styles.successCircle}>
            <CheckCircle size={32} color="#10B981" />
          </View>
          <Text style={styles.successTitle}>Activity Published!</Text>
          <Text style={styles.successDesc}>
            Your neighborhood activity has been broadcasted to all residents in <Text style={{ fontWeight: 'bold', color: '#111827' }}>Greater Noida West</Text>. Let the signups roll in!
          </Text>

          <View style={styles.infoBox}>
            <Info size={20} color="#2563EB" style={{ marginRight: 8, marginTop: 2 }} />
            <View style={{ flex: 1, alignItems: 'flex-start' }}>
              <Text style={styles.infoHeading}>Host Dashboard Ready</Text>
              <Text style={styles.infoText}>
                We have automatically created an active Group Chat and attendee tracking sheet for you. You will be notified of every new participant instantly!
              </Text>
            </View>
          </View>

          <TouchableOpacity onPress={onBack} style={styles.goBtn}>
            <Text style={styles.goBtnText}>Go to Activity Board</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            
            {/* REAL-TIME PREVIEW */}
            <View style={{ gap: 6, marginBottom: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Eye size={12} color="#2563EB" />
                <Text style={styles.previewHeading}>Real-time Live Preview Card</Text>
              </View>

              <View style={styles.previewCard}>
                <Image source={{ uri: banner }} style={styles.previewImg} />
                <View style={styles.previewDetails}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={styles.previewCatBadge}><Text style={styles.previewCatBadgeText}>{category}</Text></View>
                    <Text style={styles.previewPriceText}>{price > 0 ? `₹${price}` : 'Free'}</Text>
                  </View>
                  <Text style={styles.previewTitle} numberOfLines={1}>{title || 'Untitled Gathering'}</Text>
                  <Text style={styles.previewLoc} numberOfLines={1}>{locationName || 'Location not specified yet'}</Text>
                  <View style={styles.previewFooter}>
                    <Text style={styles.previewTimeText}>🕒 {date.split(', ')[0]} • {time.split(' - ')[0]}</Text>
                    <Text style={styles.previewSpotsText}>0/{maxSpots} spots</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* STEP 1 */}
            {step === 1 && (
              <View style={{ gap: 14 }}>
                {/* Banner image selector */}
                <View style={{ alignItems: 'flex-start' }}>
                  <Text style={styles.inputTitleLabel}>Gathering Cover Photo</Text>
                  <TouchableOpacity
                    onPress={() => {
                      const items = [
                        'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80',
                        'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80',
                        'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=80',
                        'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80'
                      ];
                      setBanner(items[Math.floor(Math.random() * items.length)]);
                    }}
                    style={styles.uploaderBox}
                  >
                    <Upload size={24} color="#9CA3AF" style={{ marginBottom: 6 }} />
                    <Text style={styles.uploaderText}>Click to cycle cover banners</Text>
                    <Text style={styles.uploaderSubtext}>Recommended dimension: 16:9 ratio landscape</Text>
                  </TouchableOpacity>
                </View>

                {/* Title */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Activity Title</Text>
                  <TextInput
                    value={title}
                    onChangeText={setTitle}
                    placeholder="e.g., Sunday Cricket Friendly T20 Match"
                    placeholderTextColor="#9CA3AF"
                    style={styles.sheetTextInput}
                  />
                </View>

                {/* Category Custom Selector */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Main Category</Text>
                  <TouchableOpacity 
                    onPress={() => setIsCatSelectorOpen(!isCatSelectorOpen)}
                    style={styles.customSelectorTrigger}
                  >
                    <Text style={styles.triggerText}>{category}</Text>
                    <Text style={styles.triggerArrow}>▼</Text>
                  </TouchableOpacity>
                  {isCatSelectorOpen && (
                    <View style={styles.customSelectorList}>
                      {ACTIVITY_CATEGORIES.map((cat) => (
                        <TouchableOpacity
                          key={cat.name}
                          onPress={() => {
                            setCategory(cat.name);
                            setIsCatSelectorOpen(false);
                          }}
                          style={styles.selectorItem}
                        >
                          <Text style={styles.selectorItemText}>{cat.name}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                {/* Description */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Description & Agenda</Text>
                  <TextInput
                    multiline
                    numberOfLines={4}
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Tell your neighbors what this gathering is about, who is welcome, and what the basic schedule looks like."
                    placeholderTextColor="#9CA3AF"
                    style={[styles.sheetTextInput, { height: 80, textAlignVertical: 'top' }]}
                  />
                </View>
              </View>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <View style={{ gap: 14 }}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Activity Date</Text>
                  <TextInput
                    value={date}
                    onChangeText={setDate}
                    placeholder="e.g. Sunday, July 12, 2026"
                    placeholderTextColor="#9CA3AF"
                    style={styles.sheetTextInput}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Time Frame</Text>
                  <TextInput
                    value={time}
                    onChangeText={setTime}
                    placeholder="e.g. 08:00 AM - 10:00 AM"
                    placeholderTextColor="#9CA3AF"
                    style={styles.sheetTextInput}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Gathering Meeting Point</Text>
                  <TextInput
                    value={locationName}
                    onChangeText={setLocationName}
                    placeholder="e.g., Sector 137 Cricket Ground, Greater Noida"
                    placeholderTextColor="#9CA3AF"
                    style={styles.sheetTextInput}
                  />
                </View>

                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={styles.inputTitleLabel}>Max Slots (People)</Text>
                    <TextInput
                      keyboardType="numeric"
                      value={String(maxSpots)}
                      onChangeText={(val) => setMaxSpots(Number(val) || 0)}
                      style={styles.sheetTextInput}
                    />
                  </View>

                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={styles.inputTitleLabel}>Seat Fee (₹)</Text>
                    <TextInput
                      keyboardType="numeric"
                      value={String(price)}
                      onChangeText={(val) => setPrice(Number(val) || 0)}
                      placeholder="0 for Free"
                      placeholderTextColor="#9CA3AF"
                      style={styles.sheetTextInput}
                    />
                  </View>
                </View>
              </View>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <View style={{ gap: 14 }}>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={styles.inputTitleLabel}>Age restriction</Text>
                    <TextInput
                      value={ageRestriction}
                      onChangeText={setAgeRestriction}
                      style={styles.sheetTextInput}
                    />
                  </View>

                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={styles.inputTitleLabel}>Difficulty level</Text>
                    <TouchableOpacity 
                      onPress={() => setIsDiffSelectorOpen(!isDiffSelectorOpen)}
                      style={styles.customSelectorTrigger}
                    >
                      <Text style={styles.triggerText}>{difficulty}</Text>
                      <Text style={styles.triggerArrow}>▼</Text>
                    </TouchableOpacity>
                    {isDiffSelectorOpen && (
                      <View style={styles.customSelectorList}>
                        {['None', 'Easy', 'Medium', 'Hard'].map((diff) => (
                          <TouchableOpacity
                            key={diff}
                            onPress={() => {
                              setDifficulty(diff);
                              setIsDiffSelectorOpen(false);
                            }}
                            style={styles.selectorItem}
                          >
                            <Text style={styles.selectorItemText}>{diff}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>
                </View>

                {/* Gender Custom Selector */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Gender Restriction</Text>
                  <TouchableOpacity 
                    onPress={() => setIsGenderSelectorOpen(!isGenderSelectorOpen)}
                    style={styles.customSelectorTrigger}
                  >
                    <Text style={styles.triggerText}>{genderRestriction}</Text>
                    <Text style={styles.triggerArrow}>▼</Text>
                  </TouchableOpacity>
                  {isGenderSelectorOpen && (
                    <View style={styles.customSelectorList}>
                      {['Any', 'Men Only', 'Women Only', 'Family Friendly'].map((gen) => (
                        <TouchableOpacity
                          key={gen}
                          onPress={() => {
                            setGenderRestriction(gen);
                            setIsGenderSelectorOpen(false);
                          }}
                          style={styles.selectorItem}
                        >
                          <Text style={styles.selectorItemText}>{gen}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                {/* Things to bring builder */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>What should attendees bring?</Text>
                  <View style={{ flexDirection: 'row', gap: 8, width: '100%' }}>
                    <TextInput
                      value={newThing}
                      onChangeText={setNewThing}
                      placeholder="e.g., Badminton Racquet"
                      placeholderTextColor="#9CA3AF"
                      style={[styles.sheetTextInput, { flex: 1 }]}
                    />
                    <TouchableOpacity onPress={handleAddThing} style={styles.innerAddBtn}>
                      <Text style={styles.innerAddBtnText}>Add</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.pillContainer}>
                    {thingsToBring.map((item, idx) => (
                      <View key={idx} style={styles.pill}>
                        <Text style={styles.pillText}>{item}</Text>
                        <TouchableOpacity onPress={() => handleRemoveThing(idx)}>
                          <X size={12} color="#4B5563" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                </View>

                {/* Rules guidelines list builder */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputTitleLabel}>Activity Guidelines / Rules</Text>
                  <View style={{ flexDirection: 'row', gap: 8, width: '100%' }}>
                    <TextInput
                      value={newRule}
                      onChangeText={setNewRule}
                      placeholder="e.g., No littering the turf park"
                      placeholderTextColor="#9CA3AF"
                      style={[styles.sheetTextInput, { flex: 1 }]}
                    />
                    <TouchableOpacity onPress={handleAddRule} style={styles.innerAddBtn}>
                      <Text style={styles.innerAddBtnText}>Add</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{ gap: 6, width: '100%', marginTop: 8 }}>
                    {rules.map((rule, idx) => (
                      <View key={idx} style={styles.ruleItemRow}>
                        <Text style={styles.ruleItemText} numberOfLines={1}>{rule}</Text>
                        <TouchableOpacity onPress={() => handleRemoveRule(idx)}>
                          <Trash2 size={14} color="#EF4444" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                </View>

              </View>
            )}

          </ScrollView>

          {/* Sticky wizard action row */}
          <View style={styles.wizardFooter}>
            {step > 1 ? (
              <TouchableOpacity onPress={() => setStep(prev => prev - 1)} style={styles.wizardBackBtn}>
                <Text style={styles.wizardBackBtnText}>Back</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={onBack} style={styles.wizardBackBtn}>
                <Text style={styles.wizardBackBtnText}>Cancel</Text>
              </TouchableOpacity>
            )}

            {step < 3 ? (
              <TouchableOpacity onPress={() => setStep(prev => prev + 1)} style={styles.wizardNextBtn}>
                <Text style={styles.wizardNextBtnText}>Continue Step</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity 
                id="btn-publish-activity"
                onPress={handleSubmitForm} 
                style={[styles.wizardNextBtn, { backgroundColor: '#2563EB' }]}
              >
                <Text style={styles.wizardNextBtnText}>Broadcast Activity</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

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
    paddingBottom: 110,
  },
  header: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    fontSize: 13,
    fontWeight: '900',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: 'bold',
    marginTop: 1,
  },
  indicatorsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  indicatorDot: {
    width: 14,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E5E7EB',
  },
  indicatorDotActive: {
    backgroundColor: '#2563EB',
  },
  successWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  successCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111827',
  },
  successDesc: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 4,
    paddingHorizontal: 12,
  },
  infoBox: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    marginTop: 20,
    width: '100%',
  },
  infoHeading: {
    fontSize: 11,
    fontWeight: '900',
    color: '#1E3A8A',
  },
  infoText: {
    fontSize: 9,
    color: '#1D4ED8',
    marginTop: 2,
    lineHeight: 13,
  },
  goBtn: {
    height: 48,
    backgroundColor: '#2563EB',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 24,
  },
  goBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  previewHeading: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#2563EB',
    textTransform: 'uppercase',
  },
  previewCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 8,
    flexDirection: 'row',
    gap: 10,
  },
  previewImg: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  previewDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  previewCatBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  previewCatBadgeText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  previewPriceText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#111827',
  },
  previewTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'left',
  },
  previewLoc: {
    fontSize: 8,
    color: '#9CA3AF',
    textAlign: 'left',
  },
  previewFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  previewTimeText: {
    fontSize: 8,
    color: '#6B7280',
  },
  previewSpotsText: {
    fontSize: 8,
    color: '#2563EB',
    fontWeight: 'bold',
  },
  inputTitleLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
    alignSelf: 'flex-start',
  },
  uploaderBox: {
    height: 120,
    width: '100%',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  uploaderText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  uploaderSubtext: {
    fontSize: 8,
    color: '#9CA3AF',
    marginTop: 2,
  },
  inputGroup: {
    alignItems: 'flex-start',
  },
  sheetTextInput: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 40,
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  customSelectorTrigger: {
    height: 40,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  triggerText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#374151',
  },
  triggerArrow: {
    fontSize: 8,
    color: '#9CA3AF',
  },
  customSelectorList: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    width: '100%',
    marginTop: 4,
    maxHeight: 150,
    overflow: 'scroll',
    zIndex: 99,
  },
  selectorItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  selectorItemText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B5563',
    textAlign: 'left',
  },
  innerAddBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 14,
  },
  innerAddBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  pillContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  pillText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  ruleItemRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 8,
  },
  ruleItemText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  wizardFooter: {
    position: 'absolute',
    bottom: 0,
    insetX: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
    flexDirection: 'row',
    gap: 8,
  },
  wizardBackBtn: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 18,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wizardBackBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6B7280',
  },
  wizardNextBtn: {
    flex: 1,
    height: 48,
    backgroundColor: '#2563EB',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wizardNextBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  }
});
