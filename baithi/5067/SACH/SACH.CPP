#include<bits/stdc++.h>
using namespace std;

bool doi_xung(string s, int l, int r)
{
	if(l>=r) return true;
	if(s[l]!=s[r]) return false;
	else return doi_xung(s, l+1, r-1);
	
}

int main()
{
	freopen("SACH.INP", "r", stdin);
	freopen("SACH.OUT", "w", stdout);
	string s;
	cin >> s;
	int q; cin >> q;
	while(q--){
		int x, y; cin >> x >> y;
		string str = s.substr(x-1,y-x+1);
		cout << doi_xung(str, 0, str.length()-1) << endl;
	}
}
