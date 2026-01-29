import React from 'react';
import {  StyleSheet,  Text,  View,  ScrollView,  TouchableOpacity,  useWindowDimensions } from 'react-native';

export default function Homepage({navigation}) {
  const { width } = useWindowDimensions();
  const isDesktop = width > 768; // Standard breakpoint for tablets/PC

  return (
    <ScrollView style={styles.container}>
      
    {/* --- NAVBAR --- */}
<View style={[styles.navbar, { paddingHorizontal: isDesktop ? '10%' : 20 }]}>
  
  {/* CLICKABLE LOGO */}
  <TouchableOpacity 
    onPress={() => navigation.replace('Homepage')} 
    style={styles.navLeft}
  >
    <Text style={styles.logoText}>WFL</Text>
    <Text style={styles.logoSubtext}>EQUIPMENT INTEGRATION CO.</Text>
  </TouchableOpacity>

  {isDesktop && (
    <View style={styles.navCenter}>
      <TouchableOpacity onPress={() => navigation.replace('Company')}>
        <Text style={styles.navLink}>Company</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => navigation.replace('Services')}>
        <Text style={styles.navLink}>Services</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => navigation.replace('Support')}>
        <Text style={styles.navLink}>Support</Text>
      </TouchableOpacity>
    </View>
  )}
        <View style={styles.navRight}>
          {isDesktop && <TouchableOpacity><Text style={styles.navLink}>Sign-up</Text></TouchableOpacity>}
          <TouchableOpacity style={styles.quoteButton}>
            <Text style={styles.quoteButtonText}>Get Quotation</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* --- HERO SECTION --- */}
      <View style={[styles.heroSection, { paddingHorizontal: isDesktop ? '10%' : 20 }]}>
        <View style={{ maxWidth: isDesktop ? 800 : '100%' }}>
          <Text style={[styles.heroTitle, { fontSize: isDesktop ? 42 : 28 }]}>
            Integrated Technical Services and Automation Solutions
          </Text>
          <Text style={styles.heroSubtitle}>
            WFL Equipment Integration Corporation provides technical service support, 
            parts and steel fabrication, trading, and automation solutions.
          </Text>
          
          <View style={[styles.heroButtonGroup, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <TouchableOpacity style={styles.outlineButton}>
              <Text style={styles.outlineButtonText}>Request a Quote</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.darkButton}>
              <Text style={styles.darkButtonText}>Contact Sales Engineer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* --- SECTIONS --- */}
      <View style={styles.whiteSection}>
        <Text style={styles.sectionHeading}>Our Services</Text>
        <TouchableOpacity style={styles.learnMoreBtn}>
          <Text style={styles.learnMoreText}>Learn More</Text>
        </TouchableOpacity>
      </View>

      {/* --- FOOTER --- */}
      <View style={[styles.footer, { 
        flexDirection: isDesktop ? 'row' : 'column',
        paddingHorizontal: isDesktop ? '10%' : 20,
        gap: isDesktop ? 0 : 20 
      }]}>
        <View>
          <Text style={styles.footerText}>U-31 & 32 Century Commercial Complex</Text>
          <Text style={styles.footerText}>Dasmarinas Cavite</Text>
        </View>
        <View>
          <Text style={styles.footerText}>Phone: (046) 686 3071</Text>
          <Text style={styles.footerText}>Email: beth.demagante@wfl.com.ph</Text>
        </View>
        <Text style={styles.footerText}>© WFL Equipment Integration Corp.</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 80,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#1a4a8e' },
  logoSubtext: { fontSize: 8, fontWeight: 'bold', color: '#77bc1f' },
  navCenter: { flexDirection: 'row', gap: 25 },
  navRight: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  navLink: { fontSize: 15, color: '#333', fontWeight: '500' },
  quoteButton: { backgroundColor: '#b3d9ff', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 4 },
  quoteButtonText: { color: '#053075', fontWeight: 'bold', fontSize: 14 },

  heroSection: {
    backgroundColor: '#959595',
    paddingVertical: 80,
  },
  heroTitle: { fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  heroSubtitle: { fontSize: 18, color: '#e0e0e0', lineHeight: 26, marginBottom: 30 },
  heroButtonGroup: { gap: 12 },
  
  outlineButton: { borderWidth: 1, borderColor: '#fff', padding: 12, borderRadius: 4, alignItems: 'center' },
  outlineButtonText: { color: '#fff', fontWeight: 'bold' },
  darkButton: { backgroundColor: '#000', padding: 12, borderRadius: 4, alignItems: 'center' },
  darkButtonText: { color: '#fff', fontWeight: 'bold' },

  whiteSection: { paddingVertical: 60, alignItems: 'center' },
  sectionHeading: { fontSize: 32, fontWeight: 'bold', marginBottom: 30 },
  learnMoreBtn: { backgroundColor: '#b3e5fc', paddingVertical: 10, paddingHorizontal: 25, borderRadius: 4 },
  learnMoreText: { fontWeight: '600' },

  footer: {
    justifyContent: 'space-between',
    paddingVertical: 40,
    backgroundColor: '#e3f2fd',
    borderTopWidth: 1,
    borderTopColor: '#cfd8dc'
  },
  footerText: { fontSize: 13, color: '#444', marginBottom: 4 }
});