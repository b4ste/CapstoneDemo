import React, { useState } from 'react'; // Added useState
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  useWindowDimensions,
  Modal // Added Modal for side menu
} from 'react-native';

export default function Support({ navigation }) {
  const { width } = useWindowDimensions();
  const [menuOpen, setMenuOpen] = useState(false); // Track mobile menu state
  
  const isDesktop = width > 768;
  const horizontalPadding = isDesktop ? '10%' : 20;

  return (
    <View style={styles.container}>
      
      {/* --- MOBILE SIDE DRAWER --- */}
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
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
        </View>
      </Modal>

      <ScrollView style={styles.scrollContainer}>
        
        {/* --- NAVBAR --- */}
        <View style={[styles.navbar, { paddingHorizontal: isDesktop ? '10%' : 20 }]}>
          <TouchableOpacity onPress={() => navigation.replace('Homepage')}>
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
            /* MOBILE HAMBURGER BUTTON */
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

        {/* --- SUPPORT HERO --- */}
        <View style={[styles.heroSection, { paddingHorizontal: horizontalPadding }]}>
          <Text style={styles.heroTitle}>Welcome to WFL Support</Text>
          <Text style={styles.heroSubtitle}>
            Your go-to resource for technical support, parts, and automation solutions.
          </Text>
          
          <View style={styles.heroButtonGroup}>
            <TouchableOpacity style={styles.outlineButton}><Text style={styles.whiteBtnText}>Contact Support</Text></TouchableOpacity>
            <TouchableOpacity style={styles.darkButton}><Text style={styles.whiteBtnText}>Get Started</Text></TouchableOpacity>
          </View>

          <View style={[styles.tabGroup, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <TouchableOpacity style={styles.tabItem}><Text style={styles.tabText}>FAQs</Text></TouchableOpacity>
            <TouchableOpacity style={styles.tabItem}><Text style={styles.tabText}>Technical Reso...</Text></TouchableOpacity>
            <TouchableOpacity style={styles.tabItem}><Text style={styles.tabText}>Service Reque...</Text></TouchableOpacity>
          </View>
        </View>

        {/* --- CONTACT FORM SECTION --- */}
        <View style={[styles.contactSection, { 
          paddingHorizontal: horizontalPadding,
          flexDirection: isDesktop ? 'row' : 'column' 
        }]}>
          
          <View style={[styles.contactLeft, { width: isDesktop ? '40%' : '100%' }]}>
            <Text style={styles.sectionHeading}>Contact Us</Text>
            <Text style={styles.bodyText}>Have questions? Reach out to us.</Text>
          </View>

          <View style={[styles.formContainer, { width: isDesktop ? '50%' : '100%' }]}>
            <Text style={styles.label}>Name</Text>
            <TextInput style={styles.input} placeholder="Enter your name" />

            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input} placeholder="Enter your email address" />

            <Text style={styles.label}>Message</Text>
            <TextInput 
              style={[styles.input, styles.textArea]} 
              placeholder="Type your message here" 
              multiline={true} 
              numberOfLines={4} 
            />

            <View style={styles.formButtons}>
              <TouchableOpacity style={styles.cancelBtn}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={styles.submitBtn}><Text style={styles.whiteBtnText}>Submit</Text></TouchableOpacity>
            </View>
          </View>
        </View>

        {/* --- FOOTER --- */}
        <View style={[styles.footer, { paddingHorizontal: horizontalPadding, flexDirection: isDesktop ? 'row' : 'column' }]}>
          <View>
            <Text style={styles.footerText}>U-31 & 32 Century Commercial Complex</Text>
            <Text style={styles.footerText}>Brgy. Salaway, Dasmarinas Cavite</Text>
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
  // Navbar
  navbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 80, borderBottomWidth: 1, borderBottomColor: '#eee' },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#1a4a8e' },
  logoSubtext: { fontSize: 8, fontWeight: 'bold', color: '#77bc1f' },
  navCenter: { flexDirection: 'row', gap: 25 },
  navLink: { fontSize: 15, color: '#333', fontWeight: '500' },
  navRight: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  quoteButton: { backgroundColor: '#b3d9ff', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 4 },
  quoteButtonText: { color: '#053075', fontWeight: 'bold' },
  userIcon: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#333' },

  // Hamburger
  hamburger: { width: 30, height: 20, justifyContent: 'space-between' },
  burgerLine: { width: 30, height: 3, backgroundColor: '#333', borderRadius: 2 },

  // Side Drawer
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', flexDirection: 'row' },
  sideDrawer: { width: 250, backgroundColor: '#fff', padding: 20, paddingTop: 60 },
  closeBtn: { position: 'absolute', top: 20, right: 20 },
  closeText: { fontSize: 24, fontWeight: 'bold' },
  drawerLink: { fontSize: 18, marginBottom: 25, fontWeight: '500', color: '#1a4a8e' },

  // Hero
  heroSection: { backgroundColor: '#0c005a', paddingVertical: 60, alignItems: 'center' },
  heroTitle: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 15, textAlign: 'center' },
  heroSubtitle: { fontSize: 16, color: '#ccc', marginBottom: 30, textAlign: 'center', maxWidth: 500 },
  heroButtonGroup: { flexDirection: 'row', gap: 15, marginBottom: 40 },
  outlineButton: { borderWidth: 1, borderColor: '#fff', padding: 12, borderRadius: 4, minWidth: 140, alignItems: 'center' },
  darkButton: { backgroundColor: '#000', padding: 12, borderRadius: 4, minWidth: 140, alignItems: 'center' },
  whiteBtnText: { color: '#fff', fontWeight: 'bold' },
  
  tabGroup: { gap: 10 },
  tabItem: { backgroundColor: '#666', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 4 },
  tabText: { color: '#fff', fontSize: 12 },

  // Contact Section
  contactSection: { paddingVertical: 80, justifyContent: 'space-between' },
  contactLeft: { marginBottom: 40 },
  sectionHeading: { fontSize: 48, fontWeight: 'bold', marginBottom: 10 },
  bodyText: { fontSize: 18, color: '#444' },

  // Form
  formContainer: { gap: 15 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 4, fontSize: 16 },
  textArea: { height: 120, textAlignVertical: 'top' },
  formButtons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 15, marginTop: 10 },
  cancelBtn: { borderWidth: 1, borderColor: '#000', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 4 },
  cancelText: { fontWeight: 'bold' },
  submitBtn: { backgroundColor: '#000', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 4 },

  // Footer
  footer: { paddingVertical: 40, backgroundColor: '#e3f2fd', justifyContent: 'space-between', gap: 20 },
  footerText: { fontSize: 13, color: '#444' }
});