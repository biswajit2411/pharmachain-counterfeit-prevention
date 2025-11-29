// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract DrugSupplyChain {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    struct Drug {
        uint256 id;
        string name;
        string manufacturer;
        uint256 manufactureDate;
        address currentOwner;
        bytes32 drugCode; // Unique authentication code (keccak256)
        string status;    // e.g., "Manufactured", "In Transit", "Delivered", "Flagged"
        bool exists;
    }

    struct TransferRecord {
        address from;
        address to;
        uint256 timestamp;
    }

    uint256 private drugCounter = 0;
    mapping(uint256 => Drug) public drugs;
    mapping(uint256 => TransferRecord[]) private transferHistory;

    event DrugAdded(uint256 indexed drugId, string name, string manufacturer, bytes32 drugCode);
    event DrugTransferred(uint256 indexed drugId, address indexed from, address indexed to, uint256 timestamp);
    event DrugStatusUpdated(uint256 indexed drugId, string oldStatus, string newStatus);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }

    modifier onlyOwnerOrCurrent(uint256 _drugId) {
        require(drugs[_drugId].exists, "Drug does not exist");
        require(
            msg.sender == drugs[_drugId].currentOwner || msg.sender == owner,
            "Only current owner or contract owner can perform this action"
        );
        _;
    }

    /// @notice Add a new drug. Only contract owner (admin) can add in this prototype.
    function addDrug(
        string memory _name,
        string memory _manufacturer,
        uint256 _manufactureDate
    ) public onlyOwner returns (uint256) {
        drugCounter++;

        // generate unique authentication code using keccak256
        bytes32 code = keccak256(abi.encodePacked(_name, _manufacturer, _manufactureDate, msg.sender, block.timestamp, drugCounter));

        drugs[drugCounter] = Drug({
            id: drugCounter,
            name: _name,
            manufacturer: _manufacturer,
            manufactureDate: _manufactureDate,
            currentOwner: msg.sender,
            drugCode: code,
            status: "Manufactured",
            exists: true
        });

        emit DrugAdded(drugCounter, _name, _manufacturer, code);
        return drugCounter;
    }

    /// @notice Transfer drug to a new owner. Records transfer history and updates status to "In Transit".
    function transferDrug(uint256 _drugId, address _newOwner) public onlyOwnerOrCurrent(_drugId) {

        //prevent from tranfer if flagged
        require(
            keccak256(bytes(drugs[_drugId].status)) != keccak256(bytes("Flagged")),
            "Transfer not allowed. Drug is flagged as suspicious or counterfeit."
        );

        address previousOwner = drugs[_drugId].currentOwner;
        drugs[_drugId].currentOwner = _newOwner;

        // push transfer record
        transferHistory[_drugId].push(TransferRecord({
            from: previousOwner,
            to: _newOwner,
            timestamp: block.timestamp
        }));

        // optionally update status
        string memory oldStatus = drugs[_drugId].status;
        drugs[_drugId].status = "In Transit";

        emit DrugTransferred(_drugId, previousOwner, _newOwner, block.timestamp);
        emit DrugStatusUpdated(_drugId, oldStatus, drugs[_drugId].status);
    }

    /// @notice Set a custom status (e.g., Delivered, Flagged). Callable by current owner or contract owner.
    function setStatus(uint256 _drugId, string memory _status) public onlyOwnerOrCurrent(_drugId) {
        string memory oldStatus = drugs[_drugId].status;
        drugs[_drugId].status = _status;
        emit DrugStatusUpdated(_drugId, oldStatus, _status);
    }

    /// @notice Get drug details including drugCode and status.
    function getDrug(uint256 _drugId) public view returns (
        uint256 id,
        string memory name,
        string memory manufacturer,
        uint256 manufactureDate,
        address currentOwner,
        bytes32 drugCode,
        string memory status
    ) {
        require(drugs[_drugId].exists, "Drug does not exist");
        Drug storage d = drugs[_drugId];
        return (d.id, d.name, d.manufacturer, d.manufactureDate, d.currentOwner, d.drugCode, d.status);
    }

    /// @notice Verify if a drug exists and return its code (useful for off-chain QR checks)
    function verifyDrug(uint256 _drugId) public view returns (bool exists_, bytes32 code_) {
        if (!drugs[_drugId].exists) {
            return (false, 0);
        }
        return (true, drugs[_drugId].drugCode);
    }

    /// @notice Return the transfer history arrays for a given drugId.
    /// Returns parallel arrays: from[], to[], timestamps[]
    function getTransferHistory(uint256 _drugId) public view returns (address[] memory froms, address[] memory tos, uint256[] memory timestamps) {
        uint256 len = transferHistory[_drugId].length;
        froms = new address[](len);
        tos = new address[](len);
        timestamps = new uint256[](len);

        for (uint256 i = 0; i < len; i++) {
            TransferRecord storage rec = transferHistory[_drugId][i];
            froms[i] = rec.from;
            tos[i] = rec.to;
            timestamps[i] = rec.timestamp;
        }

        return (froms, tos, timestamps);
    }

    /// @notice Utility: mark a drug as flagged (e.g. suspected counterfeit). Only contract owner can force-flag.
    function flagDrug(uint256 _drugId) public onlyOwner {
        require(drugs[_drugId].exists, "Drug does not exist");
        string memory oldStatus = drugs[_drugId].status;
        drugs[_drugId].status = "Flagged";
        emit DrugStatusUpdated(_drugId, oldStatus, "Flagged");
    }
}
