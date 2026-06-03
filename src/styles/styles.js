import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f4f4f4'
  },
  header: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#6200ee',
    alignItems: 'center'
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold'
  },
  totalText: {
    color: '#fff',
    marginTop: 6,
    fontSize: 16
  },
  primaryButton: {
    backgroundColor: '#6200ee',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 2
    },
    elevation: 3
  },
  itemDescription: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#222'
  },
  itemText: {
    fontSize: 14,
    color: '#555'
  },
  list: {
    paddingBottom: 40
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30
  },
  emptyText: {
    color: '#666',
    fontSize: 16
  }
});
