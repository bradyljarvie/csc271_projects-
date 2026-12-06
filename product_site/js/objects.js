
function Campaign(name, dungeonMaster, players, maxPlayers) {
    this.name = name;
    this.dungeonMaster = dungeonMaster;
    this.players = players;
    this.maxPlayers = maxPlayers;

    this.availableSeats = function() {
        return this.maxPlayers - this.players;
    };

    this.join = function() {
        if (this.players < this.maxPlayers) {
            this.players++;
            return true;
        }
        return false;
    };

    this.leave = function() {
        if (this.players > 0) {
            this.players--;
            return true;
        }
        return false;
    };
}

var campaigns = [
    new Campaign("Dragon's Keep", "Alex", 5, 6),
    new Campaign("Lost Kingdom", "Sam", 4, 7),
    new Campaign("Dark Woods", "Chris", 6, 8)
];

var campaignTableBody = document.getElementById("campaignTableBody");
var campaignStatus = document.getElementById("campaignStatus");

function updateCampaignRow(row, campaign) {
    row.cells[2].textContent = campaign.players;
    row.cells[3].textContent = campaign.availableSeats();
    row.cells[4].children[0].disabled = campaign.availableSeats() === 0;
    row.cells[4].children[1].disabled = campaign.players === 0;
}

function addCampaignRow(campaign) {
    var row = campaignTableBody.insertRow();
    row.className = "campaign-row";
    row.setAttribute("data-campaign", "true");
    row.insertCell().textContent = campaign.name;
    row.insertCell().textContent = campaign.dungeonMaster;
    row.insertCell();
    row.insertCell();
    var actions = row.insertCell();
    var joinButton = document.createElement("button");
    joinButton.textContent = "Join";
    var leaveButton = document.createElement("button");
    leaveButton.textContent = "Leave";
    actions.appendChild(joinButton);
    actions.appendChild(leaveButton);

    joinButton.addEventListener("click", function() {
        if (campaign.join()) {
            campaignStatus.textContent = "Joined " + campaign.name + ".";
        }
        updateCampaignRow(row, campaign);
    });
    leaveButton.addEventListener("click", function() {
        if (campaign.leave()) {
            campaignStatus.textContent = "Left " + campaign.name + ".";
        }
        updateCampaignRow(row, campaign);
    });
    updateCampaignRow(row, campaign);
}

for (var i = 0; i < campaigns.length; i++) {
    addCampaignRow(campaigns[i]);
}
