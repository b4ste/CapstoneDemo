import React, { useState } from 'react'; // Added useState for the menu
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  useWindowDimensions,
  Modal // Added for the pop-out menu
} from 'react-native';

export default function Homepage({ navigation }) {
  const { width } = useWindowDimensions();
  const [menuOpen, setMenuOpen] = useState(false); // Controls the side menu visibility
  
  const isDesktop = width > 768; 

  return (
    <View style={styles.container}>
      
      {/* --- MOBILE SIDE DRAWER (Hidden until burger is clicked) --- */}
      <Modal
        visible={menuOpen}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setMenuOpen(false)}
      >
        <View style={styles.menuOverlay}>
          <View style={styles.sideDrawer}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setMenuOpen(false)}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => { navigation.replace('Homepage'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { navigation.replace('Company'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Company</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { navigation.replace('Services'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Services</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => { navigation.replace('Support'); setMenuOpen(false); }}>
              <Text style={styles.drawerLink}>Support</Text>
            </TouchableOpacity>


                <View style={{ flex: 1 }} /> 

                <TouchableOpacity>
                  <Text style={styles.drawerLink}>Sign-up</Text>
                </TouchableOpacity>




                

          </View>
          {/* Transparent area: clicking outside the menu closes it */}
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
        </View>
      </Modal>

      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
        
        {/* --- NAVBAR --- */}
        <View style={[styles.navbar, { paddingHorizontal: isDesktop ? '10%' : 20 }]}>
          
          <TouchableOpacity 
            onPress={() => navigation.replace('Homepage')} 
            style={styles.navLeft}
          >
            <Text style={styles.logoText}>WFL</Text>
            <Text style={styles.logoSubtext}>EQUIPMENT INTEGRATION CO.</Text>
          </TouchableOpacity>

          {/* DESKTOP NAV LINKS */}
          {isDesktop ? (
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
          ) : (
            /* MOBILE HAMBURGER BUTTON (3 Lines) */
            <TouchableOpacity onPress={() => setMenuOpen(true)} style={styles.hamburger}>
              <View style={styles.burgerLine} />
              <View style={styles.burgerLine} />
              <View style={styles.burgerLine} />
            </TouchableOpacity>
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
        <View style={[styles.footer, { flexDirection: isDesktop ? 'row' : 'column',paddingHorizontal: isDesktop ? '10%' : 20, gap: isDesktop ? 0 : 20  }]}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContainer: { flex: 1 },
  scrollContent: { flexGrow: 1,  },
  // Navbar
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

  // Hamburger Icon Styling
  hamburger: { width: 30, height: 20, justifyContent: 'space-between' },
  burgerLine: { width: 30, height: 3, backgroundColor: '#333', borderRadius: 2 },

  // Side Drawer Styles
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', flexDirection: 'row' },
  sideDrawer: { width: 250, backgroundColor: '#fff', padding: 20, paddingTop: 60 },
  closeBtn: { position: 'absolute', top: 20, right: 20 },
  closeText: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  drawerLink: { fontSize: 18, marginBottom: 25, fontWeight: '500', color: '#1a4a8e' },

  // Hero Section
  heroSection: { backgroundColor: '#959595', paddingVertical: 80 },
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
    borderTopColor: '#cfd8dc',
    marginTop: 'auto'
  },
  footerText: { fontSize: 13, color: '#444', marginBottom: 4 }
});